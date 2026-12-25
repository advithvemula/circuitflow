// Pin maps, parts, wiring and ready-made sketches. Data only, no page code.
// Order in each side list follows the printed board, top to bottom.
const L_UNO = [["IOREF", "RESET", "3V3", "5V", "GND", "GND", "VIN", "A0", "A1", "A2", "A3", "A4", "A5"], ["SCL", "SDA", "AREF", "GND", "13", "12", "11", "10", "9", "8", "7", "6", "5", "4", "3", "2", "1", "0"], "USB at the top"];
const L_NANO = [["13", "3V3", "AREF", "A0", "A1", "A2", "A3", "A4", "A5", "A6", "A7", "5V", "RST", "GND", "VIN"], ["12", "11", "10", "9", "8", "7", "6", "5", "4", "3", "2", "GND", "RST", "0", "1"], "USB at the top"];
const L_PICO = [["GP0", "GP1", "GND", "GP2", "GP3", "GP4", "GP5", "GND", "GP6", "GP7", "GP8", "GP9", "GND", "GP10", "GP11", "GP12", "GP13", "GND", "GP14", "GP15"], ["VBUS", "VSYS", "GND", "3V3_EN", "3V3", "VREF", "GP28", "GND", "GP27", "GP26", "RUN", "GP22", "GND", "GP21", "GP20", "GP19", "GP18", "GND", "GP17", "GP16"], "USB at the top"];
const L_PI = [["3V3", "2", "3", "4", "GND", "17", "27", "22", "3V3", "10", "9", "11", "GND", "0", "5", "6", "13", "19", "26", "GND"], ["5V", "5V", "GND", "14", "15", "18", "GND", "23", "24", "GND", "25", "8", "7", "1", "GND", "12", "GND", "16", "20", "21"], "Pin 1 (3V3) is nearest the corner by the memory card"];
const LAYOUT = {
  uno: L_UNO, leonardo: L_UNO, unor4: L_UNO, nano: L_NANO, lgt: L_NANO, pico: L_PICO, picow: L_PICO, pico2: L_PICO, pi4: L_PI, zero2: L_PI,
  mega: [["IOREF", "RESET", "3V3", "5V", "GND", "GND", "VIN", ...Array.from({ length: 16 }, (_, i) => "A" + i)], ["SCL", "SDA", "AREF", "GND", "13", "12", "11", "10", "9", "8", "7", "6", "5", "4", "3", "2", "1", "0", "14", "15", "16", "17", "18", "19", "20", "21"], "USB at the top. Pins 22 to 53 are on the double row at the far end"],
  promicro: [["1", "0", "GND", "GND", "2", "3", "4", "5", "6", "7", "8", "9"], ["RAW", "GND", "RST", "VCC", "A3", "A2", "A1", "A0", "15", "14", "16", "10"], "USB at the top"],
  promini: [["1", "0", "RST", "GND", "2", "3", "4", "5", "6", "7", "8", "9"], ["RAW", "GND", "RST", "VCC", "A3", "A2", "A1", "A0", "13", "12", "11", "10"], "Programming header at the top"],
  esp32: [["EN", "36", "39", "34", "35", "32", "33", "25", "26", "27", "14", "12", "13", "GND", "VIN"], ["23", "22", "1", "3", "21", "19", "18", "5", "17", "16", "4", "2", "15", "GND", "3V3"], "30-pin version, antenna at the top and USB at the bottom"],
  esp32cam: [["5V", "GND", "12", "13", "15", "14", "2", "4"], ["3V3", "16", "0", "GND", "VCC", "3", "1", "GND"], "Seen from the camera side, card slot at the bottom"],
  s3: [["3V3", "3V3", "RST", "4", "5", "6", "7", "15", "16", "17", "18", "8", "3", "46", "9", "10", "11", "12", "13", "14", "5V", "GND"], ["GND", "43", "44", "1", "2", "42", "41", "40", "39", "38", "37", "36", "35", "0", "45", "48", "47", "21", "20", "19", "GND", "GND"], "44-pin DevKitC style, antenna at the top and USB at the bottom"],
  c3: [["5", "6", "7", "8", "9", "10", "20", "21"], ["5V", "GND", "3V3", "4", "3", "2", "1", "0"], "USB at the top"],
  nodemcu: [["A0", "NC", "NC", "10", "9", "MOSI", "CS", "MISO", "CLK", "GND", "3V3", "EN", "RST", "GND", "VIN"], ["16", "5", "4", "0", "2", "3V3", "GND", "14", "12", "13", "15", "3", "1", "GND", "3V3"], "Antenna at the top and USB at the bottom"],
  d1mini: [["RST", "A0", "16", "14", "12", "13", "15", "3V3"], ["1", "3", "5", "4", "0", "2", "GND", "5V"], "Antenna at the top and USB at the bottom"],
  rpzero: [["5V", "GND", "3V3", "GP29", "GP28", "GP27", "GP26", "GP15", "GP14"], ["GP0", "GP1", "GP2", "GP3", "GP4", "GP5", "GP6", "GP7", "GP8"], "USB at the top. GP9 to GP13 are along the bottom edge"],
  bluepill: [["B12", "B13", "B14", "B15", "A8", "A9", "A10", "A11", "A12", "A15", "B3", "B4", "B5", "B6", "B7", "B8", "B9", "5V", "GND", "3V3"], ["GND", "GND", "3V3", "RST", "B11", "B10", "B1", "B0", "A7", "A6", "A5", "A4", "A3", "A2", "A1", "A0", "C15", "C14", "C13", "VBAT"], "USB at the top"],
  blackpill: [["5V", "GND", "3V3", "B10", "B2", "B1", "B0", "A7", "A6", "A5", "A4", "A3", "A2", "A1", "A0", "RST", "C15", "C14", "C13", "VBAT"], ["3V3", "GND", "5V", "B9", "B8", "B7", "B6", "B5", "B4", "B3", "A15", "A12", "A11", "A10", "A9", "A8", "B15", "B14", "B13", "B12"], "USB at the top"],
  digispark: [["5V", "GND", "VIN"], ["5", "4", "3", "2", "1", "0"], "USB on the left"],
  microbit: [["0", "1", "2"], ["3V3", "GND"], "The five big rings along the bottom edge"]
};
const E12 = { 16: "D0", 5: "D1", 4: "D2", 0: "D3", 2: "D4", 14: "D5", 12: "D6", 13: "D7", 15: "D8", 3: "RX", 1: "TX" };
const famOf = b => b.good ? ({ picow: "pico", pico2: "pico", rpzero: "pico", d1mini: "nodemcu", esp01: "nodemcu", nano: "uno", lgt: "uno", promini: "uno", unor4: "uno", leonardo: "promicro", esp32cam: "esp32", blackpill: "bluepill", zero2: "pi4" }[b.id] || b.id) : kin(b.chip || "") === "pico2" ? "pico" : kin(b.chip || "") || "";
// What is printed next to a pin number
function pinName(b, x) {
  if (x === null || x === undefined) return "see board"; const f = famOf(b), s = String(x); if (!/^\d+$/.test(s)) return s.replace(/^P([A-C]\d)/, "$1");
  if (f === "nodemcu") return (E12[x] || "GPIO" + x) + (E12[x] ? " (GPIO" + x + ")" : ""); if (f === "pico") return "GP" + x; if (f === "bluepill") return "A" + x; if (f === "microbit") return "P" + x; if (/^(esp32|s3|c3|c6|s2mini)$/.test(f) || f === "pi4") return "GPIO" + x; if (/^(uno|mega|promicro)$/.test(f)) return "D" + x; return "pin " + x;
}
// [level, what to know]. Levels: ok, care, no, pow, gnd
function pinInfo(b, t) {
  const f = famOf(b), n = /^(GP)?\d+$/.test(t) ? +t.replace("GP", "") : null, is = (...a) => a.includes(n);
  if (t === "GND") return ["gnd", "Ground. Every part must share it with the board."]; if (/^(5V|VIN|RAW|VBUS|VSYS)$/.test(t)) return ["pow", t === "5V" || t === "VBUS" ? "5 volts out when the board runs from USB." : t === "VSYS" ? "Power in, 1.8 to 5.5 volts." : "Power in. Check your board's voltage limit first."];
  if (/^(3V3|VCC|VREF|VBAT|IOREF|AREF)$/.test(t)) return ["pow", t === "3V3" ? "3.3 volts out for small parts. Do not feed 5 volts into it." : t === "VCC" ? "The board's own running voltage." : t === "VBAT" ? "Backup battery for the clock." : "Reference voltage, not a power output for parts."];
  if (/^(RST|RESET|EN|RUN|3V3_EN)$/.test(t)) return ["care", t === "3V3_EN" ? "Connect to ground to switch the board off." : "Connect to ground for a moment to restart the board."]; if (/^(NC|CS|CLK|MISO|MOSI)$/.test(t)) return ["no", "Used inside the board. Leave it empty."];
  if (f === "esp32") { if (n >= 34 && n <= 39) return ["care", "Input only. It cannot switch anything on. Good for analog sensors."]; if (n >= 6 && n <= 11) return ["no", "Used by the board's memory. Leave it empty."]; if (is(1, 3)) return ["care", "Used by USB messages and uploads."]; if (is(0, 2, 5, 12, 15)) return ["care", n === 12 ? "Must not be pulled high while the board starts." : "Checked when the board starts, so parts here can stop it starting."]; if (is(21, 22)) return ["ok", (n === 21 ? "SDA" : "SCL") + ", the usual I2C pin. Also a normal pin."]; if (is(25, 26)) return ["ok", "Normal pin, and a true analog output."]; return ["ok", "Normal pin" + (is(4, 13, 14, 27) ? ". Its analog input stops working while Wi-Fi is on." : is(32, 33) ? " and analog input that works with Wi-Fi." : ".")]; }
  if (f === "s3") { if (is(19, 20)) return ["care", "The chip's own USB."]; if (is(43, 44)) return ["care", "Used by USB messages and uploads."]; if (is(0, 3, 45, 46)) return ["care", "Checked when the board starts."]; if (is(35, 36, 37)) return ["care", "Taken by the extra memory on boards with 8 MB PSRAM (R8)."]; if (n === 48) return ["care", "Usually wired to the colour light."]; return ["ok", "Normal pin" + (n <= 10 ? " and analog input that works with Wi-Fi." : ".")]; }
  if (f === "c3") { if (is(2, 8, 9)) return ["care", n === 9 ? "The BOOT button. Checked when the board starts." : n === 8 ? "Built-in light, SDA, and checked when the board starts." : "Checked when the board starts."]; if (is(20, 21)) return ["care", "Serial messages on some setups."]; return ["ok", "Normal pin" + (n <= 4 ? " and analog input." : ".")]; }
  if (f === "nodemcu") { if (t === "A0") return ["ok", "The only analog input. Board pin takes up to 3.3 volts."]; if (is(9, 10)) return ["no", "Used by the board's memory. Leave it empty."]; if (is(0, 2, 15)) return ["care", n === 15 ? "Must be low while the board starts." : "Must not be held low while the board starts."]; if (is(1, 3)) return ["care", "Used by USB messages and uploads."]; if (n === 16) return ["care", "Simple on and off only, and used to wake from deep sleep."]; return ["ok", is(5) ? "SCL for I2C, and a normal pin." : is(4) ? "SDA for I2C, and a normal pin." : "Normal pin."]; }
  if (f === "pico") { if (n >= 26 && n <= 29) return ["ok", "Analog input and normal pin."]; if (is(0, 1)) return ["ok", "Serial 1, or a normal pin."]; if (is(4, 5)) return ["ok", (n === 4 ? "SDA" : "SCL") + " for I2C, or a normal pin."]; return ["ok", "Normal pin."]; }
  if (f === "pi4") { if (is(0, 1)) return ["no", "Kept for add-on boards. Leave it empty."]; if (is(2, 3)) return ["ok", (n === 2 ? "SDA" : "SCL") + " for I2C."]; if (is(14, 15)) return ["care", "Serial console."]; if (is(12, 13, 18, 19)) return ["ok", "Normal pin with smooth dimming (PWM)."]; return ["ok", "Normal pin, 3.3 volts only."]; }
  if (f === "bluepill") { if (/^A1[12]$/.test(t)) return ["care", "The chip's own USB."]; if (/^(A1[345]|B[34])$/.test(t)) return ["care", "Used by the programmer unless you free it."]; if (t === "B2") return ["care", "Also the BOOT1 setting."]; if (/^C1[345]$/.test(t)) return ["care", t === "C13" ? "Built-in light. Very weak output." : "Very weak output."]; if (/^(A[0-7]|B[01])$/.test(t)) return ["ok", "Analog input and normal pin. Not safe with 5 volts."]; if (/^B[67]$/.test(t)) return ["ok", (t === "B7" ? "SDA" : "SCL") + " for I2C, or a normal pin."]; return ["ok", "Normal pin."]; }
  if (b.id === "digispark") return n === 5 ? ["care", "Weak, and often set as reset."] : is(3, 4) ? ["care", "Shared with USB. Avoid it while uploading."] : ["ok", "Normal pin."];
  if (f === "microbit") return ["ok", "Input, output and touch pin. 3.3 volts only."];
  const pwm = f === "mega" ? n >= 2 && n <= 13 : f === "promicro" ? is(3, 5, 6, 9, 10, 11, 13) : is(3, 5, 6, 9, 10, 11);
  if (is(0, 1) && b.id !== "promicro" && b.id !== "leonardo") return ["care", "Used by USB messages and uploads."]; if (/^A[67]$/.test(t) && f === "uno") return ["care", "Analog input only."]; if (/^A\d+$/.test(t)) return ["ok", "Analog input" + (f === "uno" && /A[45]/.test(t) ? ", also " + (t === "A4" ? "SDA" : "SCL") + " for I2C." : ".")];
  if (/^S(DA|CL)$/.test(t)) return ["ok", "I2C pin for sensors and screens."]; if (n === null) return ["care", "Check the maker's page."]; if (n === 13 && f !== "mega") return ["ok", "Normal pin, also wired to the built-in light."];
  return ["ok", "Normal pin" + (pwm ? " with smooth dimming (PWM)." : ".")];
}
// Default bus pins: SDA, SCL, MOSI, MISO, SCK, SS, analog input
const BUS = { microbit: [20, 19, 15, 14, 13, 16, "A0"], uno: ["A4", "A5", 11, 12, 13, 10, "A0"], mega: [20, 21, 51, 50, 52, 53, "A0"], promicro: [2, 3, 16, 14, 15, 10, "A0"], esp32: [21, 22, 23, 19, 18, 5, 34], s3: [8, 9, 11, 13, 12, 10, 1], c3: [8, 9, 6, 5, 4, 7, 0], c6: [23, 22, 19, 20, 21, 18, 0], s2mini: [8, 9, 35, 37, 36, 34, 1], nodemcu: [4, 5, 13, 12, 14, 15, "A0"], pico: [4, 5, 19, 16, 18, 17, 26], bluepill: ["PB7", "PB6", "PA7", "PA6", "PA5", "PA4", "PA0"] };
function bus(b) { const f = famOf(b); if (b.pins) { const p = b.pins; return [p[0], p[1], p[2], p[3], p[4], p[5], p[7] ?? BUS[f]?.[6] ?? "A0"]; } if (["esp32cam", "esp01", "digispark"].includes(b.id)) return null; if (b.id === "rpzero") return [4, 5, 3, 4, 2, 5, 26]; if (b.id === "leonardo") return [2, 3, null, null, null, 10, "A0"]; return BUS[f] || null; }
const low = b => !/^5 V( |$)/.test(b.volt || "") && !/^5 V$/.test(b.volt || "") && !["uno", "nano", "mega", "leonardo"].includes(b.id);

// Parts. Wires: [label on the part, role]. V = the board's own voltage.
const PARTS = [
  { id: "led", n: "LED light", w: [["Long leg, through a 220 or 330 ohm resistor", "D0"], ["Short leg", "GND"]], c: "int bright = 0;\nint step = 5;\n\nvoid setup() {\n  Serial.begin(115200);\n  pinMode({D0}, OUTPUT);\n}\n\nvoid loop() {\n  analogWrite({D0}, bright);\n  Serial.print(\"bright:\");\n  Serial.println(bright);\n  bright += step;\n  if (bright <= 0 || bright >= 255) step = -step;\n  delay(20);\n}\n" },
  { id: "button", n: "Push button", w: [["One leg", "D0"], ["Leg across from it", "GND"]], c: "void setup() {\n  Serial.begin(115200);\n  pinMode({D0}, INPUT_PULLUP);\n}\n\nvoid loop() {\n  int pressed = digitalRead({D0}) == LOW;\n  Serial.print(\"pressed:\");\n  Serial.println(pressed);\n  delay(50);\n}\n" },
  { id: "pot", n: "Knob (potentiometer)", w: [["Outer leg", "V"], ["Middle leg", "ADC"], ["Other outer leg", "GND"]], c: "void setup() {\n  Serial.begin(115200);\n}\n\nvoid loop() {\n  Serial.print(\"knob:\");\n  Serial.println(analogRead({ADC}));\n  delay(50);\n}\n" },
  { id: "ldr", n: "Light sensor (LDR)", w: [["LDR, one leg", "V"], ["LDR, other leg, joined to a 10k resistor", "ADC"], ["Other end of the 10k resistor", "GND"]], c: "void setup() {\n  Serial.begin(115200);\n}\n\nvoid loop() {\n  Serial.print(\"light:\");\n  Serial.println(analogRead({ADC}));\n  delay(100);\n}\n" },
  { id: "soil", n: "Soil moisture sensor", w: [["VCC", "V"], ["GND", "GND"], ["AOUT", "ADC"]], note: "The black capacitive type lasts much longer than the bare metal fork type.", c: "void setup() {\n  Serial.begin(115200);\n}\n\nvoid loop() {\n  Serial.print(\"soil:\");\n  Serial.println(analogRead({ADC}));\n  delay(500);\n}\n" },
  { id: "dht", n: "Temperature and humidity (DHT11 or DHT22)", lib: ["DHT sensor library"], w: [["VCC (+)", "V"], ["DATA (OUT)", "D0"], ["GND (-)", "GND"]], note: "A bare 4-leg sensor needs a 10k resistor between VCC and DATA. For the blue DHT11, change DHT22 to DHT11 in the code.", c: "#include <DHT.h>\nDHT dht({D0}, DHT22);\n\nvoid setup() {\n  Serial.begin(115200);\n  dht.begin();\n}\n\nvoid loop() {\n  Serial.print(\"temperature:\");\n  Serial.print(dht.readTemperature());\n  Serial.print(\",humidity:\");\n  Serial.println(dht.readHumidity());\n  delay(2000);\n}\n" },
  { id: "ds18", n: "Waterproof temperature probe (DS18B20)", lib: ["OneWire", "DallasTemperature"], w: [["Red", "V"], ["Yellow, with a 4.7k resistor to red", "D0"], ["Black", "GND"]], c: "#include <OneWire.h>\n#include <DallasTemperature.h>\nOneWire wire({D0});\nDallasTemperature probe(&wire);\n\nvoid setup() {\n  Serial.begin(115200);\n  probe.begin();\n}\n\nvoid loop() {\n  probe.requestTemperatures();\n  Serial.print(\"temperature:\");\n  Serial.println(probe.getTempCByIndex(0));\n  delay(1000);\n}\n" },
  { id: "sonar", n: "Distance sensor (HC-SR04)", w: [["VCC", "5V"], ["TRIG", "D0"], ["ECHO", "D1"], ["GND", "GND"]], low: "ECHO gives 5 volts, which can damage this board. Put a 1k resistor between ECHO and the pin, and a 2k resistor from the pin to GND.", c: "void setup() {\n  Serial.begin(115200);\n  pinMode({D0}, OUTPUT);\n  pinMode({D1}, INPUT);\n}\n\nvoid loop() {\n  digitalWrite({D0}, HIGH);\n  delayMicroseconds(10);\n  digitalWrite({D0}, LOW);\n  long t = pulseIn({D1}, HIGH, 30000);\n  Serial.print(\"cm:\");\n  Serial.println(t / 58.0);\n  delay(100);\n}\n" },
  { id: "pir", n: "Movement sensor (PIR HC-SR501)", w: [["VCC", "5V"], ["OUT", "D0"], ["GND", "GND"]], note: "It needs about a minute to settle after power on.", c: "void setup() {\n  Serial.begin(115200);\n  pinMode({D0}, INPUT);\n}\n\nvoid loop() {\n  Serial.print(\"movement:\");\n  Serial.println(digitalRead({D0}));\n  delay(200);\n}\n" },
  { id: "oled", n: "Small screen (OLED SSD1306, I2C)", lib: ["Adafruit SSD1306"], w: [["VCC", "V"], ["GND", "GND"], ["SDA", "SDA"], ["SCL", "SCL"]], c: "#include <Wire.h>\n#include <Adafruit_GFX.h>\n#include <Adafruit_SSD1306.h>\nAdafruit_SSD1306 screen(128, 64, &Wire, -1);\n\nvoid setup() {\n  Serial.begin(115200);\n  if (!screen.begin(SSD1306_SWITCHCAPVCC, 0x3C)) {\n    Serial.println(\"Screen not found, check the wires\");\n    while (true) delay(100);\n  }\n  screen.clearDisplay();\n  screen.setTextSize(2);\n  screen.setTextColor(SSD1306_WHITE);\n  screen.println(\"Hello!\");\n  screen.println(\"CircuitFlow\");\n  screen.display();\n}\n\nvoid loop() {\n}\n" },
  { id: "lcd", n: "Text screen (LCD 16x2 with I2C)", lib: ["LiquidCrystal I2C"], w: [["VCC", "5V"], ["GND", "GND"], ["SDA", "SDA"], ["SCL", "SCL"]], low: "This screen pulls its I2C wires to 5 volts. Use a level shifter between the screen and this board.", note: "Nothing on screen? Turn the small screw on the back. If it still fails, change 0x27 to 0x3F.", c: "#include <Wire.h>\n#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27, 16, 2);\n\nvoid setup() {\n  Wire.begin();\n  lcd.init();\n  lcd.backlight();\n  lcd.print(\"Hello!\");\n}\n\nvoid loop() {\n  lcd.setCursor(0, 1);\n  lcd.print(millis() / 1000);\n  delay(500);\n}\n" },
  { id: "bme", n: "Weather sensor (BME280, I2C)", lib: ["Adafruit BME280 Library"], w: [["VIN", "3V3"], ["GND", "GND"], ["SDA", "SDA"], ["SCL", "SCL"]], note: "Many clones sold as BME280 are BMP280, which has no humidity. If the code says not found, try address 0x77.", c: "#include <Wire.h>\n#include <Adafruit_BME280.h>\nAdafruit_BME280 bme;\n\nvoid setup() {\n  Serial.begin(115200);\n  if (!bme.begin(0x76)) {\n    Serial.println(\"Sensor not found\");\n    while (true) delay(100);\n  }\n}\n\nvoid loop() {\n  Serial.print(\"temperature:\");\n  Serial.print(bme.readTemperature());\n  Serial.print(\",humidity:\");\n  Serial.println(bme.readHumidity());\n  delay(500);\n}\n" },
  { id: "mpu", n: "Tilt and motion sensor (MPU6050, I2C)", lib: ["Adafruit MPU6050"], w: [["VCC", "V"], ["GND", "GND"], ["SDA", "SDA"], ["SCL", "SCL"]], c: "#include <Wire.h>\n#include <Adafruit_MPU6050.h>\nAdafruit_MPU6050 mpu;\n\nvoid setup() {\n  Serial.begin(115200);\n  if (!mpu.begin()) {\n    Serial.println(\"Sensor not found\");\n    while (true) delay(100);\n  }\n}\n\nvoid loop() {\n  sensors_event_t a, g, t;\n  mpu.getEvent(&a, &g, &t);\n  Serial.print(\"x:\");\n  Serial.print(a.acceleration.x);\n  Serial.print(\",y:\");\n  Serial.print(a.acceleration.y);\n  Serial.print(\",z:\");\n  Serial.println(a.acceleration.z);\n  delay(50);\n}\n" },
  { id: "servo", n: "Servo motor (SG90)", lib: ["Servo"], lib32: ["ESP32Servo"], w: [["Red", "5V"], ["Brown or black", "GND"], ["Orange or yellow", "D0"]], note: "If the board restarts when the servo moves, power the servo from its own 5 volt supply and join the grounds.", c: "#if defined(ESP32)\n  #include <ESP32Servo.h>\n#else\n  #include <Servo.h>\n#endif\nServo servo;\n\nvoid setup() {\n  servo.attach({D0});\n}\n\nvoid loop() {\n  for (int a = 0; a <= 180; a += 5) { servo.write(a); delay(30); }\n  for (int a = 180; a >= 0; a -= 5) { servo.write(a); delay(30); }\n}\n" },
  { id: "motor", n: "Two motors (L298N driver)", w: [["12V", "Battery +"], ["GND", "Battery - and board GND"], ["IN1", "D0"], ["IN2", "D1"], ["IN3", "D2"], ["IN4", "D3"]], note: "Never power motors from the board. Use a battery pack, and always join the grounds.", c: "void setup() {\n  pinMode({D0}, OUTPUT);\n  pinMode({D1}, OUTPUT);\n  pinMode({D2}, OUTPUT);\n  pinMode({D3}, OUTPUT);\n}\n\nvoid drive(int left, int right) {\n  digitalWrite({D0}, left > 0);\n  digitalWrite({D1}, left < 0);\n  digitalWrite({D2}, right > 0);\n  digitalWrite({D3}, right < 0);\n}\n\nvoid loop() {\n  drive(1, 1);\n  delay(1000);\n  drive(0, 0);\n  delay(1000);\n  drive(-1, -1);\n  delay(1000);\n  drive(0, 0);\n  delay(1000);\n}\n" },
  { id: "relay", n: "Relay module", w: [["VCC", "5V"], ["GND", "GND"], ["IN", "D0"]], low: "Some 5 volt relay modules do not switch from a 3.3 volt pin. Look for one that says 3.3 V trigger.", note: "Use it only for low-voltage things such as a 12 volt lamp. For anything on wall power, buy a certified smart plug.", c: "void setup() {\n  pinMode({D0}, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite({D0}, HIGH);\n  delay(2000);\n  digitalWrite({D0}, LOW);\n  delay(2000);\n}\n" },
  { id: "neo", n: "Colour light strip (WS2812B)", lib: ["Adafruit NeoPixel"], w: [["5V", "5V"], ["GND", "GND"], ["DIN, through a 330 ohm resistor", "D0"]], note: "More than about 8 lights need their own 5 volt supply, with the grounds joined.", c: "#include <Adafruit_NeoPixel.h>\nAdafruit_NeoPixel strip(8, {D0}, NEO_GRB + NEO_KHZ800);\nint hue = 0;\n\nvoid setup() {\n  strip.begin();\n  strip.setBrightness(40);\n}\n\nvoid loop() {\n  strip.rainbow(hue);\n  strip.show();\n  hue += 256;\n  delay(20);\n}\n" },
  { id: "rfid", n: "Card reader (RFID RC522)", lib: ["MFRC522"], w: [["3.3V", "3V3"], ["GND", "GND"], ["RST", "RST"], ["SDA (SS)", "SS"], ["MOSI", "MOSI"], ["MISO", "MISO"], ["SCK", "SCK"]], note: "Power it with 3.3 volts only. 5 volts destroys it.", c: "#include <SPI.h>\n#include <MFRC522.h>\nMFRC522 reader({SS}, {RST});\n\nvoid setup() {\n  Serial.begin(115200);\n  SPI.begin();\n  reader.PCD_Init();\n}\n\nvoid loop() {\n  if (!reader.PICC_IsNewCardPresent() || !reader.PICC_ReadCardSerial()) return;\n  Serial.print(\"Card:\");\n  for (byte i = 0; i < reader.uid.size; i++) {\n    Serial.print(\" \");\n    Serial.print(reader.uid.uidByte[i], HEX);\n  }\n  Serial.println();\n  reader.PICC_HaltA();\n}\n" }
];
// Works out every wire for one part on one board, or says why it cannot
function wire(part, b) {
  if (b.kind === "mpu") return { err: "This helper is for microcontroller boards. For Linux boards, use the pin map." }; const x = bus(b), v5 = !low(b), out = [], use = {}, f = famOf(b);
  for (const [lab, role] of part.w) {
    let pin = null, text = role;
    if (role === "V") text = v5 ? "5V" : "3V3"; else if (["5V", "3V3", "GND"].includes(role) || /Battery/.test(role)) text = role === "5V" && !v5 ? "5V, VIN or VBUS (USB power)" : role;
    else { const i = ["SDA", "SCL", "MOSI", "MISO", "SCK", "SS", "ADC"].indexOf(role); if (i >= 0) pin = x?.[i]; else if (role === "RST") pin = [...b.p, 3, 2, 10].find(q => !(x || []).slice(2, 6).includes(q)); else pin = b.p[+role[1]]; if (pin === null || pin === undefined || b.id === "esp01") return { err: "This board does not have the free pins that this part needs." }; text = pinName(b, pin); use[role] = pin; }
    out.push([lab, text, pin]);
  }
  const notes = []; if (part.note) notes.push(part.note); if (part.low && !v5) notes.push(part.low); if (role5(part) && b.id === "promini") notes.push("Use VCC on a 5 volt Pro Mini."); if (b.sure === false && !b.pins) notes.push("These pins are common choices, not from this board's own list. Check that they are printed on your board and free."); if (f === "nodemcu" && use.ADC) notes.push("The bare ESP8266 chip takes only 1 volt here, but the pin on this board takes 3.3 volts.");
  const libs = (f === "esp32" || /^(s3|c3|c6|s2mini)$/.test(f)) && part.lib32 ? part.lib32 : part.id === "servo" && /^(nodemcu|pico)$/.test(f) ? [] : part.lib || [];
  return { rows: out, notes, libs, code: "// " + part.n + " on " + b.n + "\n" + part.c.replace(/\{(\w+)\}/g, (_, r) => use[r] ?? 2) };
}
const role5 = p => p.w.some(x => x[1] === "5V");

// Board test for the clone report card. Reads flash, never writes it.
const TEST_SKETCH = `// CircuitFlow board test
#if defined(ESP32)
  #include <WiFi.h>
  #include <esp_flash.h>
#elif defined(ESP8266)
  #include <ESP8266WiFi.h>
#elif defined(__AVR__)
  #include <avr/boot.h>
#endif

void item(const char* k, long v) { Serial.print(",\\""); Serial.print(k); Serial.print("\\":"); Serial.print(v); }

#if defined(ESP32) || defined(ESP8266)
// A chip that lies about its size shows the same data twice
int wraps(uint32_t size) {
  static uint32_t a[64], b[64];
  bool any = false, same = true;
  for (uint32_t at = 0x1000; at < 0x9000; at += 0x1000) {
    if (!ESP.flashRead(at, a, 256) || !ESP.flashRead(size / 2 + at, b, 256)) return -1;
    for (int i = 0; i < 64; i++) { if (a[i] != 0xFFFFFFFF) any = true; if (a[i] != b[i]) same = false; }
  }
  return any ? same : -1;
}
int wifiCount(int& best) {
  WiFi.mode(WIFI_STA);
  int n = WiFi.scanNetworks();
  best = -120;
  for (int i = 0; i < n; i++) if (WiFi.RSSI(i) > best) best = WiFi.RSSI(i);
  return n;
}
#endif

void setup() {
  Serial.begin(115200);
  delay(2500);
  Serial.print("CF{\\"ok\\":1");
#if defined(ESP32)
  uint32_t real = 0;
  esp_flash_get_physical_size(NULL, &real);
  item("flash", real); item("wrap", wraps(real)); item("cores", ESP.getChipCores()); item("mhz", ESP.getCpuFreqMHz()); item("heap", ESP.getHeapSize());
  item("psram", ESP.getPsramSize());
  if (ESP.getPsramSize()) {
    int bad = 0; uint8_t* m = (uint8_t*)ps_malloc(65536);
    if (m) { for (int i = 0; i < 65536; i++) m[i] = i * 7; for (int i = 0; i < 65536; i++) if (m[i] != (uint8_t)(i * 7)) bad++; free(m); } else bad = 1;
    item("psbad", bad);
  }
  #if !CONFIG_IDF_TARGET_ESP32P4 && !CONFIG_IDF_TARGET_ESP32H2
    int best; int n = wifiCount(best); item("nets", n); item("rssi", best);
  #endif
#elif defined(ESP8266)
  uint32_t real = ESP.getFlashChipRealSize();
  item("flash", real); item("wrap", wraps(real)); item("cores", 1); item("mhz", ESP.getCpuFreqMHz()); item("heap", ESP.getFreeHeap());
  int best; int n = wifiCount(best); item("nets", n); item("rssi", best);
#elif defined(ARDUINO_ARCH_RP2040)
  item("heap", rp2040.getTotalHeap()); item("mhz", F_CPU / 1000000); item("temp", analogReadTemp());
#elif defined(__AVR__)
  item("flash", FLASHEND + 1L); item("ram", RAMEND - RAMSTART + 1L); item("mhz", F_CPU / 1000000);
  item("s1", boot_signature_byte_get(2)); item("s2", boot_signature_byte_get(4));
  #if defined(__AVR_ATmega328P__) || defined(__AVR_ATmega168__)
    ADMUX = _BV(REFS0) | _BV(MUX3) | _BV(MUX2) | _BV(MUX1);
    delay(20); ADCSRA |= _BV(ADSC); while (ADCSRA & _BV(ADSC));
    ADCSRA |= _BV(ADSC); while (ADCSRA & _BV(ADSC));
    item("mv", 1125300L / ADC);
  #endif
#endif
  Serial.println("}");
}

void loop() {
  static unsigned long next = 0;
  if (millis() >= next) { Serial.print("T:"); Serial.println(millis()); next = millis() + 500; }
}
`;

// Phone remote: the board itself serves the page. Controls: {t: switch | button | slider | reading, n, p}
function remoteSketch(ctrl, key) {
  const q = s => String(s).replace(/[^\p{L}\p{N} .,!?+-]/gu, "").slice(0, 24) || "Control", k = key.replace(/\W/g, ""), pin = c => Math.max(0, Math.min(99, +c.p || 0));
  const html = ctrl.map((c, i) => c.t === "switch" ? `<label>${q(c.n)}<input type=checkbox onchange="s(${i},+this.checked)"></label>` : c.t === "button" ? `<button onpointerdown="s(${i},1)" onpointerup="s(${i},0)" onpointerleave="s(${i},0)">${q(c.n)}</button>` : c.t === "slider" ? `<label>${q(c.n)}<input type=range max=255 value=0 onchange="s(${i},this.value)"></label>` : `<label>${q(c.n)}<b id=r${i}>-</b></label>`).join("\n");
  const page = `<!DOCTYPE html><meta charset=utf-8><meta name=viewport content="width=device-width"><title>CircuitFlow remote</title><style>body{font:20px sans-serif;margin:20px;color:#111;background:#fff}label,button{display:flex;justify-content:space-between;align-items:center;gap:16px;width:100%;padding:18px;margin:0 0 12px;border:0;border-radius:18px;background:#d6e3ff;font:inherit;font-weight:700;box-sizing:border-box}button{background:#005cc5;color:#fff;justify-content:center;touch-action:none}input[type=checkbox]{width:34px;height:34px}input[type=range]{flex:1}</style><h1>Remote</h1>\n${html}\n<script>var k=new URLSearchParams(location.search).get('k')||'';function s(i,v){fetch('/set?k='+k+'&i='+i+'&v='+v)}\n${ctrl.some(c => c.t === "reading") ? "setInterval(function(){fetch('/get?k='+k).then(function(r){return r.json()}).then(function(j){for(var i in j){var e=document.getElementById('r'+i);if(e)e.textContent=j[i]}})},1000)" : ""}</script>`;
  const setup = ctrl.filter(c => c.t !== "reading").map(c => `  pinMode(${pin(c)}, OUTPUT);`).join("\n"), sets = ctrl.map((c, i) => c.t === "reading" ? "" : `    if (i == ${i}) ${c.t === "slider" ? `analogWrite(${pin(c)}, constrain(v, 0, 255))` : `digitalWrite(${pin(c)}, v ? HIGH : LOW)`};`).filter(Boolean).join("\n");
  const gets = ctrl.map((c, i) => c.t === "reading" ? `    j += String(j.length() > 1 ? "," : "") + "\\"${i}\\":" + String(analogRead(${c.a0 ? "A0" : pin(c)}));` : "").filter(Boolean).join("\n");
  return LINK_SKETCH.replace("// Wireless info link for ESP32, ESP8266 and Pico W.", "// Phone remote for ESP32, ESP8266 and Pico W.\n// Only phones on the same Wi-Fi with the secret link can use it.")
    .replace("String info() {", () => `const char* KEY = "${k}";\nconst char PAGE[] PROGMEM = R"HTML(${page})HTML";\n\nbool allowed() {\n  if (server.arg("k") == KEY) return true;\n  server.send(403, "text/plain", "Use the full link from CircuitFlow");\n  return false;\n}\n\nString info() {`)
    .replace("  server.begin();", () => `${setup}\n  server.on("/", []() { if (allowed()) server.send_P(200, "text/html", PAGE); });\n  server.on("/set", []() {\n    if (!allowed()) return;\n    int i = server.arg("i").toInt(), v = server.arg("v").toInt();\n    (void)i; (void)v;\n${sets}\n    server.send(200, "text/plain", "ok");\n  });\n  server.on("/get", []() {\n    if (!allowed()) return;\n    String j = "{";\n${gets}\n    server.send(200, "application/json", j + "}");\n  });\n  server.begin();`);
}

// Kids' blocks. A program is {start: [...], loop: [...]}; repeat and ifbtn hold more blocks in "in".
const BLK = {
  on: ["Light on", []], off: ["Light off", []], wait: ["Wait", [["s", 1, "seconds"]]], beep: ["Beep", [["note", 440, "how high"], ["s", 0.3, "seconds"]]], say: ["Send a message", [["text", "Hello", "words"]]], repeat: ["Repeat", [["n", 3, "times"]], 1], ifbtn: ["If the button is pressed", [], 1]
};
function blocksToCode(prog, b) {
  const num = (v, lo, hi) => Math.max(lo, Math.min(hi, +v || 0)); let id = 0;
  const gen = (L, d) => L.map(x => { const s = "  ".repeat(d); switch (x.t) { case "on": return s + "digitalWrite(LIGHT, HIGH);\n"; case "off": return s + "digitalWrite(LIGHT, LOW);\n"; case "wait": return s + `delay(${Math.round(num(x.s, 0, 60) * 1000)});\n`; case "beep": return s + `tone(BUZZER, ${Math.round(num(x.note, 50, 5000))}, ${Math.round(num(x.s, 0, 10) * 1000)});\n` + s + `delay(${Math.round(num(x.s, 0, 10) * 1000)});\n`; case "say": return s + `Serial.println(${JSON.stringify(String(x.text || "").replace(/[^\p{L}\p{N} .,!?]/gu, "").slice(0, 40))});\n`; case "repeat": { const v = "i" + id++; return s + `for (int ${v} = 0; ${v} < ${Math.round(num(x.n, 1, 100))}; ${v}++) {\n${gen(x.in || [], d + 1)}${s}}\n`; } case "ifbtn": return s + `if (digitalRead(BUTTON) == LOW) {\n${gen(x.in || [], d + 1)}${s}}\n`; } return ""; }).join("");
  return `const int LIGHT = ${b.p[0]};\nconst int BUZZER = ${b.p[1]};\nconst int BUTTON = ${b.p[3]};\n\nvoid setup() {\n  Serial.begin(115200);\n  pinMode(LIGHT, OUTPUT);\n  pinMode(BUTTON, INPUT_PULLUP);\n${gen(prog.start, 1)}}\n\nvoid loop() {\n${gen(prog.loop, 1)}}\n`;
}

// Talks to MicroPython or CircuitPython. send(text) writes to the board; feed(text) is given what it answers.
class PyLink {
  constructor(send) { this.send = send; this.buf = ""; this.wake = null; this.onText = null; }
  feed(t) { this.buf += t; this.wake?.(); }
  async until(mark, ms) { const end = Date.now() + ms; for (; ;) { const i = this.buf.indexOf(mark); if (i >= 0) { const r = this.buf.slice(0, i); this.buf = this.buf.slice(i + mark.length); return r; } if (Date.now() > end) throw Error("The board did not answer. It may not be running Python."); await new Promise(r => { this.wake = r; setTimeout(r, 100); }); } }
  async enter() { await this.send("\r\x03\x03"); await new Promise(r => setTimeout(r, 300)); this.buf = ""; await this.send("\r\x01"); await this.until("raw REPL; CTRL-B to exit\r\n>", 4000); }
  async exec(code, ms = 10000, live = null) {
    this.buf = ""; for (let i = 0; i < code.length; i += 200) { await this.send(code.slice(i, i + 200)); await new Promise(r => setTimeout(r, 12)); } await this.send("\x04"); await this.until("OK", 5000);
    let seen = 0; const tick = live && setInterval(() => { const e = this.buf.indexOf("\x04"), t = e < 0 ? this.buf : this.buf.slice(0, e); if (t.length > seen) { live(t.slice(seen)); seen = t.length; } }, 80);
    try { const out = await this.until("\x04", ms); if (live && out.length > seen) live(out.slice(seen)); const err = await this.until("\x04", 5000); await this.until(">", 3000); if (err.trim()) throw Error(err.trim().split("\n").pop().trim()); return out; } finally { if (tick) clearInterval(tick); }
  }
  async list() { const o = await this.exec("import os\nfor f in os.listdir():\n s=os.stat(f)\n print(s[6], 1 if s[0]&0x4000 else 0, f)\n"); return o.split("\n").map(l => /^(\d+) ([01]) (.+?)\r?$/.exec(l)).filter(Boolean).map(m => ({ size: +m[1], dir: m[2] === "1", name: m[3] })); }
  async read(name) { const o = await this.exec("try:\n import ubinascii as B\nexcept ImportError:\n import binascii as B\nf=open(" + JSON.stringify(name) + ",'rb')\nwhile True:\n d=f.read(192)\n if not d: break\n print(B.b2a_base64(d).decode().strip())\nf.close()\n", 60000); const bin = o.split(/\s+/).filter(Boolean).map(x => atob(x)).join(""); return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0))); }
  async write(name, text) { const by = new TextEncoder().encode(text); await this.exec("try:\n import ubinascii as B\nexcept ImportError:\n import binascii as B\nf=open(" + JSON.stringify(name) + ",'wb')\n"); for (let i = 0; i < by.length; i += 192) await this.exec("f.write(B.a2b_base64('" + btoa(String.fromCharCode(...by.slice(i, i + 192))) + "'))\n"); await this.exec("f.close()\n"); }
  async remove(name) { await this.exec("import os\nos.remove(" + JSON.stringify(name) + ")\n"); }
}

// Lessons, shared by the kids page and the phone app
const LED = "#ifndef LED_BUILTIN\n  #define LED_BUILTIN {LED}\n#endif\n\n";
const fill = (t, b) => t.replace(/\{LED\}/g, b.led).replace(/\{P(\d)\}/g, (_, i) => b.p[i]);
const PINS = "const int RED = {P0};\nconst int YELLOW = {P1};\nconst int GREEN = {P2};\nconst int BUTTON = {P3};\n\n";
const M = [
  { n: "Blinky light", c: "#0a66d0", d: "Make the tiny light on your board wink.", parts: "Only your board and its USB cable", s: ["Ask a grown-up to help you plug the board into the computer.", "Look for a tiny light on the board.", "Press Send to my board and wait.", "Change 200 to 1000 in the code. What happens?"], k: LED + "void setup() {\n  pinMode(LED_BUILTIN, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(LED_BUILTIN, HIGH);  // light one way\n  delay(200);                       // wait a little\n  digitalWrite(LED_BUILTIN, LOW);   // light the other way\n  delay(200);\n}\n" },
  { n: "Traffic light", c: "#1f9d4d", d: "Red, yellow and green take turns.", parts: "3 LEDs, 3 resistors (220 or 330 ohm), 4 wires, a breadboard", s: ["Unplug the board before you touch any wires.", "Push in the red, yellow and green LEDs.", "Join each long leg through a resistor to its pin: red to pin {P0}, yellow to pin {P1}, green to pin {P2}.", "Join all the short legs to GND.", "Ask a grown-up to check, then plug in and send the code."], k: PINS + "void setup() {\n  pinMode(RED, OUTPUT);\n  pinMode(YELLOW, OUTPUT);\n  pinMode(GREEN, OUTPUT);\n}\n\nvoid show(int light, int ms) {\n  digitalWrite(light, HIGH);\n  delay(ms);\n  digitalWrite(light, LOW);\n}\n\nvoid loop() {\n  show(RED, 3000);\n  show(GREEN, 3000);\n  show(YELLOW, 1000);\n}\n" },
  { n: "Magic button", c: "#7a4bd1", d: "Press a button to light an LED.", parts: "1 LED, 1 resistor (220 or 330 ohm), 1 push button, 4 wires, a breadboard", s: ["Unplug the board first.", "Join the LED's long leg through the resistor to pin {P0}, and its short leg to GND.", "Join one side of the button to pin {P3} and the other side to GND.", "Ask a grown-up to check, then plug in and send the code.", "Can you change the code so the light is on until you press?"], k: PINS + "void setup() {\n  pinMode(RED, OUTPUT);\n  pinMode(BUTTON, INPUT_PULLUP);\n}\n\nvoid loop() {\n  if (digitalRead(BUTTON) == LOW) {  // LOW means pressed\n    digitalWrite(RED, HIGH);\n  } else {\n    digitalWrite(RED, LOW);\n  }\n}\n" },
  { n: "Beep machine", c: "#f08a00", d: "Play a rising tune.", parts: "1 passive buzzer and 2 wires", s: ["Unplug the board first.", "Join the buzzer's + leg to pin {P0} and the other leg to GND.", "Ask a grown-up to check, then plug in and send the code.", "Change the numbers in the list to make your own tune."], k: PINS + "int notes[] = {262, 294, 330, 349, 392};\n\nvoid setup() {\n}\n\nvoid loop() {\n  for (int i = 0; i < 5; i++) {\n    tone(RED, notes[i], 200);\n    delay(250);\n  }\n  delay(3000);\n}\n" },
  { n: "Quick fingers", c: "#d6336c", d: "How fast can you press when the light comes on?", parts: "The same parts as Magic button", s: ["Build Magic button first.", "Send this code to your board.", "Wait for the light, then press as fast as you can.", "Quick blinks mean you were fast. Slow blinks mean try again."], k: PINS + "void setup() {\n  pinMode(RED, OUTPUT);\n  pinMode(BUTTON, INPUT_PULLUP);\n}\n\nvoid loop() {\n  digitalWrite(RED, LOW);\n  delay(random(2000, 5000));\n  digitalWrite(RED, HIGH);\n  unsigned long start = millis();\n  while (digitalRead(BUTTON) == HIGH) delay(1);\n  unsigned long took = millis() - start;\n  int speed = took < 350 ? 80 : 400;\n  for (int i = 0; i < 6; i++) {\n    digitalWrite(RED, i % 2);\n    delay(speed);\n  }\n}\n" }
];
if (typeof module !== "undefined") module.exports = { LAYOUT, PARTS, wire, bus, pinInfo, pinName, TEST_SKETCH, remoteSketch, blocksToCode, PyLink, famOf };
