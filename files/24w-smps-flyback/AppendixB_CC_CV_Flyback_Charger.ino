/*
 * CC-CV battery-charger firmware transcribed from Appendix B of
 * SMPS_REPORT_FINAL.pdf (pages 89–92 in the uploaded 92-page report).
 *
 * The report's firmware appendix sets TARGET_CURRENT = 2000 mA and
 * TARGET_VOLTAGE = 14.0 V, while the design table specifies a nominal
 * 12 V, 2 A, 24 W output. This discrepancy is called out in the portfolio.
 *
 * This is a transcription of the report code, not a reviewed or certified
 * power-converter controller. Do not flash or operate it on hardware without
 * engineering review, validated sensing/scaling, fault handling, control-loop
 * stability work and a safe test procedure.
 */

#include <Wire.h>
#include <Adafruit_INA219.h>

// --- Configuration ---
const int PWM_PIN = 15;
const int FREQUENCY = 20000;
const int RESOLUTION = 10;
const int SDA_PIN = 4;
const int SCL_PIN = 5;

// --- PWM Limits (10-bit: 0 to 1023) ---
const int MIN_DUTY = 102; // 10%
const int MAX_DUTY = 460; // 45%

// --- Charging Targets ---
const float TARGET_CURRENT = 2000.0; // 2 Amps constant current target (in mA)
const float TARGET_VOLTAGE = 14.0;   // 14 Volts constant voltage target

// --- State Machine ---
enum ChargeState { STATE_CC, STATE_CV };
ChargeState currentState = STATE_CC; // Start in Constant Current

// --- PID Constants ---
float Kp_CC = 0.5;
float Ki_CC = 0.5;
float Kd_CC = 0.0;
float Kp_CV = 2.0;
float Ki_CV = 2.0;
float Kd_CV = 0.0;

// --- PID Variables ---
float integral = 0;
float lastError = 0;
float currentDutyRaw = MIN_DUTY;
unsigned long lastTime = 0;

Adafruit_INA219 ina219;

void setup() {
  Serial.begin(115200);

  // 1. Initialize I2C and Sensor
  Wire.setSDA(SDA_PIN);
  Wire.setSCL(SCL_PIN);
  Wire.begin();
  if (!ina219.begin()) {
    Serial.println("INA219 not found!");
    while (1);
  }

  // 2. Initialize PWM
  pinMode(PWM_PIN, OUTPUT);
  analogWriteFreq(FREQUENCY);
  analogWriteResolution(RESOLUTION);

  // 3. SOFT-START PHASE
  // Printed messages are fine in setup() before the plotter starts reading
  Serial.println("Starting Soft-Start...");
  for (int i = 0; i <= MIN_DUTY; i++) {
    analogWrite(PWM_PIN, i);
    delay(20);
  }
  currentDutyRaw = MIN_DUTY;

  lastTime = millis();
}

void loop() {
  unsigned long now = millis();
  float dt = (now - lastTime) / 1000.0; // Time step in seconds

  if (dt >= 0.05) { // Run control loop every 50ms
    // A. Read Sensors
    float busVoltage = ina219.getBusVoltage_V();
    float shuntVoltage = ina219.getShuntVoltage_mV();
    float loadVoltage = busVoltage + (shuntVoltage / 1000);
    float current_mA = ina219.getCurrent_mA();

    // B. State Transition Check
    if (currentState == STATE_CC && loadVoltage >= TARGET_VOLTAGE) {
      currentState = STATE_CV;
      integral = 0;
      lastError = 0;
    }

    // C. Select Error and Gains based on Active Stage
    float error = 0;
    float activeKp = 0, activeKi = 0, activeKd = 0;

    if (currentState == STATE_CC) {
      error = TARGET_CURRENT - current_mA;
      activeKp = Kp_CC;
      activeKi = Ki_CC;
      activeKd = Kd_CC;
    } else { // STATE_CV
      error = TARGET_VOLTAGE - loadVoltage;
      activeKp = Kp_CV;
      activeKi = Ki_CV;
      activeKd = Kd_CV;
    }

    // D. Calculate PID
    float P = activeKp * error;

    if (currentDutyRaw > MIN_DUTY && currentDutyRaw < MAX_DUTY) {
      integral += error * dt;
    }
    float I = activeKi * integral;
    float D = activeKd * (error - lastError) / dt;

    // E. Calculate Output
    float pidOutput = P + I + D;
    currentDutyRaw = constrain(currentDutyRaw + pidOutput, MIN_DUTY, MAX_DUTY);

    // F. Apply PWM
    analogWrite(PWM_PIN, (int)currentDutyRaw);

    // G. Serial Telemetry (UPDATED FOR SERIAL PLOTTER)
    // Format: Label1:Value1,Label2:Value2
    Serial.print("Voltage_V:");
    Serial.print(loadVoltage);
    Serial.print(",");

    Serial.print("Current_A:");
    Serial.println(current_mA / 1000.0); // Converted to Amps so it scales perfectly on the graph with Voltage

    // Save state for next loop
    lastError = error;
    lastTime = now;
  }
}
