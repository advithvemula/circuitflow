// Board, chip and USB knowledge used by the app. Specs are the usual ones for each design; clones vary.
const USB = {
  "1A86:7523": ["CH340", "WCH", "bridge"], "1A86:5523": ["CH341", "WCH", "bridge"], "1A86:7522": ["CH340K", "WCH", "bridge"],
  "1A86:55D4": ["CH9102", "WCH", "bridge"], "1A86:55D3": ["CH343", "WCH", "bridge"], "1A86:55D2": ["CH342", "WCH", "bridge"],
  "10C4:EA60": ["CP2102", "Silicon Labs", "bridge"], "10C4:EA70": ["CP2105", "Silicon Labs", "bridge"],
  "0403:6001": ["FT232R", "FTDI", "bridge"], "0403:6015": ["FT231X", "FTDI", "bridge"], "0403:6010": ["FT2232", "FTDI", "bridge"], "0403:6014": ["FT232H", "FTDI", "bridge"],
  "067B:2303": ["PL2303", "Prolific", "bridge"], "067B:23A3": ["PL2303GC", "Prolific", "bridge"],
  "2341:0043": ["ATmega16U2", "Arduino", "arduino", "uno"], "2341:0001": ["ATmega8U2", "Arduino", "arduino", "uno"], "2341:0243": ["ATmega16U2", "Arduino", "arduino", "uno"], "2A03:0043": ["ATmega16U2", "Arduino", "arduino", "uno"],
  "2341:0042": ["ATmega16U2", "Arduino", "arduino", "mega"], "2341:0010": ["ATmega8U2", "Arduino", "arduino", "mega"], "2A03:0042": ["ATmega16U2", "Arduino", "arduino", "mega"],
  "2341:8036": ["USB inside ATmega32U4", "Arduino", "native", "leonardo"], "2341:0036": ["USB inside ATmega32U4", "Arduino", "native", "leonardo"],
  "2341:8037": ["USB inside ATmega32U4", "Arduino", "native", "promicro"], "2341:0037": ["USB inside ATmega32U4", "Arduino", "native", "promicro"],
  "2341:0069": ["USB inside RA4M1", "Arduino", "native", "unor4"], "2341:1002": ["ESP32-S3 USB helper", "Arduino", "native", "unor4"],
  "1B4F:9205": ["USB inside ATmega32U4", "SparkFun", "native", "promicro"], "1B4F:9206": ["USB inside ATmega32U4", "SparkFun", "native", "promicro"],
  "303A:1001": ["USB inside the ESP32 chip", "Espressif", "espnative"], "303A:0002": ["USB inside ESP32-S2", "Espressif", "native", "s2mini"],
  "2E8A:0003": ["RP2040 USB loader", "Raspberry Pi", "boot", "pico"], "2E8A:000F": ["RP2350 USB loader", "Raspberry Pi", "boot", "pico2"],
  "2E8A:0005": ["USB inside the Pico chip", "Raspberry Pi", "py", "pico"], "2E8A:000A": ["USB inside RP2040", "Raspberry Pi", "native", "pico"], "2E8A:0009": ["USB inside RP2350", "Raspberry Pi", "native", "pico2"],
  "2E8A:000C": ["Debug probe", "Raspberry Pi", "tool"], "2E8A:F00A": ["USB inside RP2040", "Raspberry Pi", "native", "picow"], "2E8A:F00F": ["USB inside RP2350", "Raspberry Pi", "native", "pico2"],
  "0483:5740": ["USB inside STM32", "STMicro", "native", "blackpill"], "0483:DF11": ["STM32 USB loader (DFU)", "STMicro", "boot", "blackpill"],
  "0483:3748": ["ST-Link V2 programmer", "STMicro", "tool"], "0483:374B": ["ST-Link on a Nucleo board", "STMicro", "tool"],
  "1EAF:0003": ["STM32duino loader", "Maple", "boot", "bluepill"], "1EAF:0004": ["USB inside STM32", "Maple", "native", "bluepill"],
  "0D28:0204": ["DAPLink helper", "micro:bit", "native", "microbit"], "16D0:0753": ["Digispark loader", "Digistump", "boot", "digispark"],
  "1F3A:EFE8": ["Allwinner loader (FEL)", "Allwinner Linux board", "boot"], "2207:350A": ["Rockchip RK3568 loader", "Rockchip Linux board", "boot"], "2207:350B": ["Rockchip RK3588 loader", "Rockchip Linux board", "boot"], "2207:330C": ["Rockchip RK3399 loader", "Rockchip Linux board", "boot"], "2207:320C": ["Rockchip RK3328 loader", "Rockchip Linux board", "boot"], "1B8E:C003": ["Amlogic loader", "Amlogic Linux board", "boot"],
  "0A5C:2711": ["Raspberry Pi 4 USB loader", "Raspberry Pi", "boot", "pi4"], "0A5C:2712": ["Raspberry Pi 5 USB loader", "Raspberry Pi", "boot"], "0A5C:2764": ["Raspberry Pi 3 USB loader", "Raspberry Pi", "boot"], "0A5C:2763": ["Raspberry Pi Zero USB loader", "Raspberry Pi", "boot"],
  "1366:0105": ["J-Link on a dev kit", "SEGGER", "bridge"], "1366:1015": ["J-Link on a dev kit", "SEGGER", "bridge"], "1366:0101": ["J-Link programmer", "SEGGER", "tool"], "03EB:2141": ["Atmel-ICE programmer", "Microchip", "tool"], "03EB:2111": ["EDBG helper", "Microchip", "bridge"], "03EB:2157": ["EDBG helper", "Microchip", "bridge"], "03EB:2175": ["nEDBG helper", "Microchip", "bridge"], "03EB:2145": ["mEDBG helper", "Microchip", "bridge"], "1A86:55D5": ["CH9104", "WCH", "bridge"], "1A86:8010": ["WCH-Link programmer", "WCH", "tool"], "1A86:55E0": ["WCH chip loader (CH32 or CH55x)", "WCH", "boot"], "4348:55E0": ["WCH chip loader (CH32 or CH55x)", "WCH", "boot"], "0403:6011": ["FT4232", "FTDI", "bridge"], "1CBE:00FD": ["Stellaris debug helper", "Texas Instruments", "bridge"], "0451:BEF3": ["XDS110 debug helper", "Texas Instruments", "bridge"],
  "16C0:0483": ["Teensy USB", "PJRC", "native"], "16C0:0478": ["Teensy loader", "PJRC", "boot"], "16C0:05DC": ["USBasp programmer", "open design", "tool"], "1781:0C9F": ["USBtiny programmer", "open design", "tool"]
};
const DRIVER = {
  WCH: ["CH340 driver from WCH", "https://www.wch-ic.com/downloads/CH341SER_EXE.html"],
  "Silicon Labs": ["CP210x driver from Silicon Labs", "https://www.silabs.com/developer-tools/usb-to-uart-bridge-vcp-drivers"],
  FTDI: ["VCP driver from FTDI", "https://ftdichip.com/drivers/vcp-drivers/"],
  Prolific: ["PL2303 driver from Prolific", "https://www.prolific.com.tw/US/ShowProduct.aspx?p_id=225&pcid=41"]
};

const CHIPS = {
  "1E950F": ["ATmega328P", "uno"], "1E9514": ["ATmega328 (not the low-power P version)", "uno"], "1E9516": ["ATmega328PB", "nano"], "1E9406": ["ATmega168", "nano"], "1E940B": ["ATmega168P", "nano"],
  "1E9801": ["ATmega2560", "mega"], "1E9703": ["ATmega1280", "mega"], "1E9307": ["ATmega8", "uno"], "1E9587": ["ATmega32U4", "promicro"], "1E930B": ["ATtiny85", "digispark"],
  esp32: ["ESP32", "esp32"], esp32s2: ["ESP32-S2", "s2mini"], esp32s3: ["ESP32-S3", "s3"], esp32c3: ["ESP32-C3", "c3"], esp32c6: ["ESP32-C6", "c6"], esp8266: ["ESP8266", "nodemcu"],
  esp32c2: ["ESP32-C2", null], esp32h2: ["ESP32-H2", null], esp32p4: ["ESP32-P4", null], esp32c5: ["ESP32-C5", null], esp32c61: ["ESP32-C61", null]
};
const FLASHMAKER = { EF: "Winbond", C8: "GigaDevice", "20": "XMC", "68": "Boya", "5E": "Zbit", "0B": "XTX", A1: "Fudan", "85": "Puya", C2: "Macronix", "9D": "ISSI", "1C": "EON", CD: "TH" };

const URLS = {
  esp32: "https://espressif.github.io/arduino-esp32/package_esp32_index.json",
  esp8266: "https://arduino.esp8266.com/stable/package_esp8266com_index.json",
  rp2040: "https://github.com/earlephilhower/arduino-pico/releases/download/global/package_rp2040_index.json",
  STMicroelectronics: "https://github.com/stm32duino/BoardManagerFiles/raw/main/package_stmicroelectronics_index.json",
  adafruit: "https://adafruit.github.io/arduino-board-index/package_adafruit_index.json",
  Seeeduino: "https://files.seeedstudio.com/arduino/package_seeeduino_boards_index.json",
  MiniCore: "https://mcudude.github.io/MiniCore/package_MCUdude_MiniCore_index.json",
  MegaCore: "https://mcudude.github.io/MegaCore/package_MCUdude_MegaCore_index.json",
  ATTinyCore: "http://drazzy.com/package_drazzy.com_index.json", megaTinyCore: "http://drazzy.com/package_drazzy.com_index.json", DxCore: "http://drazzy.com/package_drazzy.com_index.json",
  lgt8fx: "https://raw.githubusercontent.com/dbuezas/lgt8fx/master/package_lgt8fx_index.json",
  WCH: "https://github.com/openwch/board_manager_files/raw/main/package_ch32v_index.json",
  teensy: "https://www.pjrc.com/teensy/package_teensy_index.json",
  sandeepmistry: "https://sandeepmistry.github.io/arduino-nRF5/package_nRF5_boards_index.json",
  SiliconLabs: "https://siliconlabs.github.io/arduino/package_arduinosilabs_index.json",
  realtek: "https://github.com/ambiot/ambd_arduino/raw/master/Arduino_package/package_realtek_amebad_index.json"
};

// f = Arduino board code, led = built-in light pin, p = safe pins for beginner projects, col = usual colour of the circuit board
const B = (id, n, chip, speed, flash, ram, volt, io, analog, wl, usb, kind, lvl, cost, good, watch, f, led, p, col, side) =>
  ({ id, n, chip, speed, flash, ram, volt, io, analog, wl, usb, kind, lvl, cost, good, watch, f, led, p, col, side });
const BOARDS = [
  B("uno", "Uno R3 clone", "ATmega328P", "16 MHz, 1 core", "32 KB", "2 KB", "5 V", "20 (14 digital + 6 analog)", "6 inputs, 10-bit", "None", "CH340 or ATmega16U2", "mcu", "Easy", 1, "first projects, school, shields, 5 V sensors", "Some use the flat SMD chip, which cannot be swapped if it burns out. Check that the 3.3 V pin really gives 3.3 V.", "arduino:avr:uno", 13, [9, 10, 11, 7], "#0b4a7a", 16),
  B("nano", "Nano V3 clone", "ATmega328P", "16 MHz, 1 core", "32 KB", "2 KB", "5 V", "22 (14 digital + 8 analog)", "8 inputs, 10-bit", "None", "CH340", "mcu", "Easy", 1, "small breadboard projects, robots, cheap spares", "Many ship with the old boot loader, so uploads fail until the slower setting is picked. Some carry an ATmega168 with half the memory.", "arduino:avr:nano:cpu=atmega328old", 13, [9, 10, 11, 7], "#0d3f66", 15),
  B("lgt", "Nano with LGT8F328P", "LGT8F328P", "32 MHz, 1 core", "32 KB", "2 KB", "5 V or 3.3 V", "22 to 24", "12-bit", "None", "CH340 or CH9102", "mcu", "Some practice", 1, "a faster, very cheap Nano", "Often sold as an ordinary Nano. It needs its own board package, and code that depends on exact timing can behave differently.", "lgt8fx:avr:328", 13, [9, 10, 11, 7], "#5a1f6b", 15),
  B("mega", "Mega 2560 clone", "ATmega2560", "16 MHz, 1 core", "256 KB", "8 KB", "5 V", "70 (54 digital + 16 analog)", "16 inputs, 10-bit", "None", "CH340 or ATmega16U2", "mcu", "Easy", 2, "3D printers, many sensors, lots of pins", "The voltage regulator on cheap ones overheats above about 9 V input.", "arduino:avr:mega:cpu=atmega2560", 13, [9, 10, 11, 7], "#0b4a7a", 18),
  B("leonardo", "Leonardo clone", "ATmega32U4", "16 MHz, 1 core", "32 KB", "2.5 KB", "5 V", "20", "12 inputs, 10-bit", "None", "Built into the chip", "mcu", "Some practice", 1, "keyboards, game controllers, mouse projects", "The COM port changes for a moment while uploading.", "arduino:avr:leonardo", 13, [9, 10, 11, 7], "#0b4a7a", 16),
  B("promicro", "Pro Micro clone", "ATmega32U4", "16 MHz (5 V) or 8 MHz (3.3 V)", "32 KB", "2.5 KB", "5 V or 3.3 V", "18", "9 inputs, 10-bit", "None", "Built into the chip", "mcu", "Some practice", 1, "custom keyboards, button boxes", "The micro USB socket tears off easily. Picking the wrong voltage version makes the board seem dead.", "arduino:avr:micro", 17, [9, 10, 5, 7], "#8a1622", 12),
  B("promini", "Pro Mini clone", "ATmega328P", "16 MHz (5 V) or 8 MHz (3.3 V)", "32 KB", "2 KB", "5 V or 3.3 V", "22", "8 inputs, 10-bit", "None", "None, needs a USB adapter", "mcu", "Advanced", 1, "battery projects that sleep for months", "It has no USB. You need a separate FT232 or CH340 adapter.", "arduino:avr:pro:cpu=16MHzatmega328", 13, [9, 10, 11, 7], "#8a1622", 12),
  B("digispark", "Digispark clone", "ATtiny85", "16.5 MHz, 1 core", "8 KB (about 6 KB free)", "512 bytes", "5 V", "6", "4 inputs, 10-bit", "None", "Built with software USB", "mcu", "Advanced", 1, "tiny one-job gadgets", "It shows no COM port and often struggles on USB 3 sockets.", null, 1, [0, 1, 2, 4], "#0b4a7a", 4),
  B("unor4", "Uno R4 WiFi style", "Renesas RA4M1", "48 MHz, 1 core", "256 KB", "32 KB", "5 V", "20", "6 inputs, 14-bit", "Wi-Fi and Bluetooth LE", "ESP32-S3 helper", "mcu", "Easy", 3, "Uno shields plus wireless", "Copies are new and vary. Check the wireless chip is really there.", "arduino:renesas_uno:unor4wifi", 13, [9, 10, 11, 7], "#0b4a7a", 16),
  B("esp32", "ESP32 DevKit clone", "ESP32 (WROOM-32)", "240 MHz, 2 cores", "4 MB", "520 KB", "3.3 V", "about 25 usable", "up to 18 inputs, 12-bit", "Wi-Fi 4 and Bluetooth 4.2", "CP2102, CH340 or CH9102", "mcu", "Easy", 1, "smart home, web pages, Bluetooth, robots", "Pins are not safe with 5 V. 30-pin and 38-pin versions differ in width. Some need the BOOT button held while uploading.", "esp32:esp32:esp32", 2, [25, 26, 27, 33], "#111", 15),
  B("esp32cam", "ESP32-CAM clone", "ESP32-S", "240 MHz, 2 cores", "4 MB", "520 KB + 4 MB PSRAM", "3.3 V (5 V supply)", "about 9 usable", "limited", "Wi-Fi 4 and Bluetooth 4.2", "None, needs an adapter or MB base", "mcu", "Advanced", 1, "cheap camera, doorbell, video car", "It resets on weak power, so give it a solid 5 V supply. Some are sold without working PSRAM.", "esp32:esp32:esp32cam", 33, [12, 13, 14, 15], "#111", 8),
  B("s3", "ESP32-S3 DevKit clone", "ESP32-S3", "240 MHz, 2 cores", "8 or 16 MB", "512 KB + up to 8 MB PSRAM", "3.3 V", "about 36", "20 inputs, 12-bit", "Wi-Fi 4 and Bluetooth 5 LE", "CH343 and USB in the chip", "mcu", "Some practice", 2, "voice, screens, cameras, small AI, USB gadgets", "Sellers mix up N8R2, N16R8 and similar codes. Read the chip here to see the true flash size.", "esp32:esp32:esp32s3", 48, [4, 5, 6, 7], "#111", 18),
  B("c3", "ESP32-C3 SuperMini", "ESP32-C3", "160 MHz, 1 RISC-V core", "4 MB", "400 KB", "3.3 V", "13", "6 inputs, 12-bit", "Wi-Fi 4 and Bluetooth 5 LE", "USB in the chip", "mcu", "Easy", 1, "tiny wireless sensors, wearables", "Some batches have weak Wi-Fi because the antenna sits too close to other parts.", "esp32:esp32:esp32c3", 8, [4, 5, 6, 7], "#111", 8),
  B("c6", "ESP32-C6 SuperMini", "ESP32-C6", "160 MHz, 1 RISC-V core", "4 MB", "512 KB", "3.3 V", "about 20", "7 inputs, 12-bit", "Wi-Fi 6, Bluetooth 5 LE, Zigbee, Thread", "USB in the chip", "mcu", "Some practice", 2, "new smart home projects, Matter, Zigbee", "It needs a recent ESP32 board package.", "esp32:esp32:esp32c6", 15, [2, 3, 18, 19], "#111", 10),
  B("s2mini", "ESP32-S2 Mini", "ESP32-S2", "240 MHz, 1 core", "4 MB", "320 KB + 2 MB PSRAM", "3.3 V", "about 27", "18 inputs, 13-bit", "Wi-Fi 4, no Bluetooth", "USB in the chip", "mcu", "Some practice", 1, "Wi-Fi keyboards and USB gadgets", "It has no Bluetooth, although some listings say it does.", "esp32:esp32:esp32s2", 15, [2, 3, 4, 5], "#4b1c63", 16),
  B("nodemcu", "NodeMCU ESP8266 clone", "ESP8266 (ESP-12)", "80 or 160 MHz, 1 core", "4 MB", "about 80 KB for your code", "3.3 V", "about 11", "1 input, 10-bit", "Wi-Fi 4, no Bluetooth", "CH340 or CP2102", "mcu", "Easy", 1, "cheap Wi-Fi switches and sensors", "The V3 board is too wide for one breadboard. Pin labels (D1) are not the chip numbers (GPIO5).", "esp8266:esp8266:nodemcuv2", 2, [5, 4, 14, 12], "#111", 15),
  B("d1mini", "D1 Mini clone", "ESP8266 (ESP-12)", "80 or 160 MHz, 1 core", "4 MB", "about 80 KB for your code", "3.3 V", "11", "1 input, 10-bit", "Wi-Fi 4, no Bluetooth", "CH340", "mcu", "Easy", 1, "small Wi-Fi projects with stackable shields", "Some copies are sold with 1 MB flash in place of 4 MB.", "esp8266:esp8266:d1_mini", 2, [5, 4, 14, 12], "#0b4a7a", 8),
  B("esp01", "ESP-01 module", "ESP8266", "80 or 160 MHz, 1 core", "1 MB (512 KB on old blue ones)", "about 80 KB for your code", "3.3 V only", "2 to 4", "None", "Wi-Fi 4, no Bluetooth", "None, needs an adapter", "mcu", "Advanced", 1, "adding Wi-Fi to another board", "5 V destroys it, and an Uno's 3.3 V pin is too weak to run it.", "esp8266:esp8266:generic", 2, [0, 2, 0, 2], "#111", 4),
  B("pico", "Pico clone (RP2040)", "RP2040", "133 MHz, 2 cores", "2 MB (clones 4 to 16 MB)", "264 KB", "3.3 V", "26", "3 inputs, 12-bit", "None", "USB in the chip", "mcu", "Easy", 1, "MicroPython, fast signals, LEDs, sound", "USB-C clones move some pins compared with the original Pico, so check the printed labels.", "rp2040:rp2040:rpipico", 25, [14, 15, 16, 17], "#3c1a55", 20),
  B("picow", "Pico W", "RP2040", "133 MHz, 2 cores", "2 MB", "264 KB", "3.3 V", "26", "3 inputs, 12-bit", "Wi-Fi 4 and Bluetooth 5.2", "USB in the chip", "mcu", "Easy", 2, "MicroPython with Wi-Fi", "Some look-alikes carry an ESP8266 in place of the original radio, so normal Pico W code fails.", "rp2040:rp2040:rpipicow", 64, [14, 15, 16, 17], "#0f5b32", 20),
  B("rpzero", "RP2040-Zero", "RP2040", "133 MHz, 2 cores", "2 MB", "264 KB", "3.3 V", "about 20", "4 inputs, 12-bit", "None", "USB in the chip", "mcu", "Some practice", 1, "tiny keyboards and wearables", "Its light is a colour pixel on pin 16, so ordinary blink code does nothing.", "rp2040:rp2040:waveshare_rp2040_zero", 16, [2, 3, 4, 5], "#111", 9),
  B("pico2", "Pico 2 (RP2350)", "RP2350", "150 MHz, 2 cores", "4 MB", "520 KB", "3.3 V", "26", "3 inputs, 12-bit", "None (2 W version has Wi-Fi)", "USB in the chip", "mcu", "Easy", 2, "faster Pico projects, audio, maths", "Older add-on code may need an update for this chip.", "rp2040:rp2040:rpipico2", 25, [14, 15, 16, 17], "#0f5b32", 20),
  B("bluepill", "Blue Pill", "STM32F103C8T6", "72 MHz, 1 core", "64 KB (often 128)", "20 KB", "3.3 V", "37", "10 inputs, 12-bit", "None", "USB in the chip, needs ST-Link first", "mcu", "Advanced", 1, "learning ARM, motor control", "The chip is very often a copy such as CS32 or CKS32. Many boards also have a wrong USB resistor.", "STMicroelectronics:stm32:GenF1:pnum=BLUEPILL_F103C8", 32, [1, 2, 3, 4], "#0b3f8a", 20),
  B("blackpill", "Black Pill F411", "STM32F411CEU6", "100 MHz, 1 core", "512 KB", "128 KB", "3.3 V", "32", "10 inputs, 12-bit", "None", "USB in the chip", "mcu", "Advanced", 1, "fast maths, audio, motor control", "The cheaper F401 version has half the flash and half the memory.", "STMicroelectronics:stm32:GenF4:pnum=BLACKPILL_F411CE", 32, [1, 2, 3, 4], "#111", 20),
  B("nicenano", "nRF52840 Pro Micro clone", "nRF52840", "64 MHz, 1 core", "1 MB", "256 KB", "3.3 V", "about 18", "7 inputs, 12-bit", "Bluetooth 5, Zigbee, Thread", "USB in the chip", "mcu", "Advanced", 2, "wireless keyboards, long battery life", "Cheap ones can draw more sleep current than the original.", null, 15, [2, 3, 4, 5], "#111", 12),
  B("microbit", "micro:bit V2", "nRF52833", "64 MHz, 1 core", "512 KB", "128 KB", "3.3 V", "19 on the edge", "6 inputs", "Bluetooth 5 LE and radio", "DAPLink helper", "mcu", "Easy", 3, "kids, classrooms, block coding", "Microsoft MakeCode is the easiest way to program it. Uploading from here uses the nRF5 package.", "sandeepmistry:nRF5:BBCmicrobitV2", 21, [0, 1, 2, 8], "#111", 6),
  B("pi4", "Raspberry Pi 4 Model B", "BCM2711, Cortex-A72", "1.5 to 1.8 GHz, 4 cores", "microSD or USB drive", "1 to 8 GB", "3.3 V pins (5 V supply)", "28", "None", "Wi-Fi 5 and Bluetooth 5", "Runs Linux, connect by SSH", "mpu", "Some practice", 3, "full computer, media, servers, learning Linux", "Use a real 5 V 3 A supply. Fake memory cards cause most failures.", null, 17, [17, 27, 22, 23], "#0f5b32", 20),
  B("zero2", "Raspberry Pi Zero 2 W", "RP3A0, Cortex-A53", "1 GHz, 4 cores", "microSD", "512 MB", "3.3 V pins (5 V supply)", "28", "None", "Wi-Fi 4 and Bluetooth 4.2", "Runs Linux, connect by SSH", "mpu", "Some practice", 2, "small Linux gadgets, cameras", "The older Zero W looks alike but is much slower.", null, 17, [17, 27, 22, 23], "#0f5b32", 20),
  B("opi3", "Orange Pi Zero 3", "Allwinner H618, Cortex-A53", "1.5 GHz, 4 cores", "microSD", "1 to 4 GB", "3.3 V pins (5 V supply)", "about 20", "None", "Wi-Fi 5 and Bluetooth 5", "Runs Linux, connect by SSH", "mpu", "Advanced", 2, "cheap home server", "Raspberry Pi system images do not work. Use Orange Pi or Armbian images.", null, 17, [17, 27, 22, 23], "#111", 13),
  B("duo", "Milk-V Duo", "CV1800B, RISC-V C906", "1 GHz, 1 core", "microSD", "64 MB", "3.3 V", "up to 26", "2 inputs", "None", "Linux over USB network", "mpu", "Advanced", 1, "very small Linux, learning RISC-V", "Its memory is tiny, so desktop software will not run.", null, 25, [14, 15, 16, 17], "#0b4a7a", 20)
];

// STM32 factory loader chip numbers
const STMID = { "410": "STM32F103 (medium)", "412": "STM32F103 (small)", "414": "STM32F103 (large)", "418": "STM32F105 or F107", "420": "STM32F100", "440": "STM32F030 or F05x", "444": "STM32F03x", "445": "STM32F04x or F070x6", "448": "STM32F07x", "442": "STM32F09x or F030xC", "422": "STM32F303 or F302", "438": "STM32F303 or F334", "439": "STM32F301 or F302", "432": "STM32F373", "411": "STM32F2", "413": "STM32F405 or F407", "419": "STM32F42x or F43x", "423": "STM32F401xB/C", "433": "STM32F401xD/E", "431": "STM32F411", "441": "STM32F412", "463": "STM32F413", "421": "STM32F446", "458": "STM32F410", "449": "STM32F74x or F75x", "451": "STM32F76x or F77x", "452": "STM32F72x or F73x", "415": "STM32L47x or L48x", "435": "STM32L43x", "461": "STM32L496", "417": "STM32L05x or L06x", "447": "STM32L07x", "425": "STM32L03x or L04x", "416": "STM32L1", "450": "STM32H743 or H750", "480": "STM32H7A3 or H7B0", "483": "STM32H72x or H73x", "460": "STM32G07x or G08x", "466": "STM32G03x or G04x", "456": "STM32G05x or G06x", "467": "STM32G0B1 or G0C1", "468": "STM32G431 or G441", "469": "STM32G47x or G48x", "497": "STM32WLE5 or WL55", "495": "STM32WB55", "443": "STM32C011", "453": "STM32C031", "482": "STM32U575 or U585", "484": "STM32H563 or H573" };

// ---------- every other board: loaded from all.json ----------
// Row: name, maker, chip, MHz, flash KB, memory KB, wireless, USB IDs, Arduino board code, needs USB serial option, web page, summary
const DB = new Map(), BYUSB = new Map(), BYNAME = new Map();
const nrm = s => String(s).toLowerCase().replace(/\+/g, "plus").replace(/[^a-z0-9]/g, "");
const kin = c => { c = c.toUpperCase(); return /ESP32-S3/.test(c) ? "s3" : /ESP32-S2/.test(c) ? "s2mini" : /ESP32-(C6|C5|H2)/.test(c) ? "c6" : /ESP32-C/.test(c) ? "c3" : /ESP32-P/.test(c) ? null : /ESP32/.test(c) ? "esp32" : /8266|8285/.test(c) ? "nodemcu" : /RP2350/.test(c) ? "pico2" : /RP2040/.test(c) ? "pico" : /32U4/.test(c) ? "promicro" : /MEGA(328|168)/.test(c) ? "uno" : /MEGA(2560|1280)/.test(c) ? "mega" : null; };
const size = k => !k ? "" : k >= 1024 ? Math.round(k / 102.4) / 10 + " MB" : k + " KB";
function addRows(rows) {
  for (const [n, maker, chip, mhz, fl, ram, wl, usb, f, cdc, url, about, pins] of rows) {
    if (n === "Raspberry Pi") continue;
    const id = "x-" + nrm(n), lin = f === "linux", like = BOARDS.find(b => b.id === kin(chip)), low = /^(ESP|RP2|nRF|STM32|SAM|ATSAM|IMXRT|MIMXRT|MK|GD32|EFR32|RA[46])/i.test(chip);
    const b = { id, n, chip: lin ? "Linux board" : chip || "Not listed", speed: mhz ? mhz + " MHz" : "", flash: lin ? "" : size(fl), ram: ram ? size(ram) + " for your code" : "", volt: low ? "3.3 V" : lin ? "3.3 V pins on most" : "", io: "", analog: "", wl: wl.length ? wl.join(", ") : lin ? "" : "None", usb: lin ? "Runs Linux, connect by SSH" : "", kind: lin ? "mpu" : "mcu", lvl: "", cost: 0, good: "", watch: "", f: lin ? null : f || null, led: pins?.[6] ?? like?.led ?? 2, p: like?.p ?? [2, 3, 4, 5], sure: !!like, col: like?.col ?? (lin ? "#0f5b32" : "#1d3f5e"), side: like?.side ?? 14, url, cdc, maker, pins: pins || null, about: about || "", key: nrm(n + maker + chip + (about || "")) };
    DB.set(id, b); if (!BYNAME.has(nrm(n))) BYNAME.set(nrm(n), b); if (maker) BYNAME.set(nrm(maker + n), b);
    for (const u of usb) BYUSB.has(u) ? BYUSB.get(u).push(b) : BYUSB.set(u, [b]);
  }
}
const boardById = id => BOARDS.find(b => b.id === id) || DB.get(id) || BOARDS.find(b => b.id === "esp32");
// Best match for a name that a board reports about itself
function byName(t, linux) {
  const k = nrm(t || ""); if (k.length < 4) return null; const hit = BYNAME.get(k); if (hit && (!linux || hit.kind === "mpu")) return hit;
  let best = null; for (const [n, b] of BYNAME) if (n.length > 5 && (b.kind === "mpu") === !!linux && (k.includes(n) || (k.length > 7 && n.includes(k))) && (!best || Math.abs(n.length - k.length) < Math.abs(best[0].length - k.length))) best = [n, b]; return best?.[1] || null;
}
function searchBoards(q, max = 60) {
  const w = q.toLowerCase().split(/\s+/).map(nrm).filter(Boolean), Q = nrm(q); if (!w.length) return []; const out = [];
  for (const b of [...BOARDS, ...DB.values()]) { const k = b.key || (b.key = nrm(b.n + b.chip + b.good)); if (!w.every(x => k.includes(x))) continue; const n = nrm(b.n); out.push([n === Q ? 0 : n.startsWith(Q) ? 1 : n.includes(Q) ? 2 : w.every(x => n.includes(x)) ? 3 : n.startsWith(w[0]) ? 4 : n.includes(w[0]) ? 5 : 6, b.good ? 0 : 1, b.n.length, b]); }
  return out.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]).slice(0, max).map(x => x[3]);
}

// Hardware address prefixes of board makers
const OUI = { A: "A8610A", D: "2CF7F1", E: "004B12 007007 048308 04B247 083A8D 083AF2 089272 08A6F7 08B61F 08D1F9 08F9E0 0C4EA0 0C8B95 0CB815 0CDC7E 10003B 10061C 1020BA 1051DB 10521C 1091A8 1097BD 10B41D 10BDA3 140808 142B2F 14335C 146393 14C19F 188B0E 18FE34 1C6920 1C8F57 1C9DC2 1CC3AB 1CDBD4 2043A8 206EF1 209BA9 20E7C8 240AC4 244CAB 24587C 2462AB 246F28 24A160 24B2DE 24D7EB 24DCC3 24EC4A 2805A5 28372F 28562F 288485 2C3AE8 2CBCBB 2CF432 3030F9 3076F5 308398 30AEA4 30C6F7 30C922 30EDA0 345F45 348518 34865D 349454 34987A 34AB95 34B472 34B7DA 34CDB0 38182B 3844BE 3C0F02 3C6105 3C71BF 3C8427 3C8A1F 3CDC75 3CE90E 4022D8 404CCA 409151 40F520 441793 441BF6 441D64 4827E2 4831B7 483FDA 485519 489D31 48CA43 48E729 48F6EE 4C11AE 4C7525 4CC382 4CEBD6 500291 50787D 543204 5443B2 545AA6 588C81 58BF25 58CF79 58E6C5 5C013B 5CCF7F 600194 6055F9 64B708 64E833 680947 6825DD 686725 68B6B3 68C63A 68FE71 6CB456 6CC840 70039F 70041D 704BCA 70AF09 70B8F6 744DBD 781C3C 782184 78421C 78E36D 78EE4C 7C2C67 7C7398 7C87CE 7C9EBD 7CDFA1 80646F 806599 807D3A 80B54E 80F1B2 80F3DA 840D8E 841FE8 84CCA8 84F3EB 84F703 84FCE6 8813BF 8856A6 885721 88F155 8C4B14 8C4F00 8C8C29 8C94DF 8CAAB5 8CBFEA 8CCE4E 8CFD49 901506 90380C 907069 9097D5 90E5B1 943CC6 9451DC 9454C5 94A990 94B555 94B97E 94E686 983DAE 9888E0 98A316 98CDAC 98F4AB 9C139E 9C9C1F 9C9E6E A020A6 A0764E A085E3 A0A3B3 A0B765 A0DD6C A0F262 A47B9D A4CB8F A4CF12 A4E57C A4F00F A8032A A842E3 A84674 A848FA AC0BFB AC1518 AC276E AC67B2 ACA704 ACD074 ACEBE6 B08184 B0A604 B0A732 B0B21C B0CBD8 B43A45 B48A0A B4BFE9 B4E62D B8D61A B8F009 B8F862 BCDDC2 BCFF4D C049EF C04E30 C05D89 C0CDD6 C44F33 C45BBE C4D8D5 C4DD57 C4DEE2 C82B96 C82E18 C8C9A3 C8F09E CC50E3 CC7B5C CC8DA2 CCBA97 CCDBA7 D0CF13 D0EF76 D48AFC D48C49 D4D4DA D4E9F4 D4F98D D8132A D83BDA D885AC D8A01D D8BC38 D8BFC0 D8F15B DC0675 DC1ED5 DC4F22 DC5475 DCB4D9 DCDA0C E05A1B E072A1 E08CFE E09806 E0E2E6 E465B8 E4B063 E4B323 E80690 E831CD E83DC1 E868E7 E86BEA E89F6D E8DB84 E8F60A EC6260 EC64C9 EC94CB ECC9FF ECDA3B ECE334 ECFABC F008D1 F0161D F024F9 F09E9E F0F5BD F412FA F42DC9 F4650B F4CFA2 F85B1B F8B3B7 FC012C FCB467 FCE8C0 FCF5C4", F: "9876B6", H: "001E06", N: "00044B 3C6D66 48B02D 4CBB47 AC3AE2", O: "C0742B", P: "94944A", R: "28CDC1 2CCF67 88A29E B827EB D83ADD DCA632 E45F01 F040AF9 8C1F6434A", S: "48DA356", Y: "70B3D5499" };
const OUINAME = { E: "Espressif", R: "Raspberry Pi", N: "NVIDIA Jetson", O: "Orange Pi", H: "ODROID", P: "Particle", Y: "Pycom", A: "Arduino", F: "Adafruit", S: "Sipeed", D: "Seeed" };
const OUIMAP = Object.fromEntries(Object.entries(OUI).flatMap(([k, v]) => v.split(" ").map(p => [p, k])));
const LINK_SKETCH = `// Wireless info link for ESP32, ESP8266 and Pico W.
// Type your own Wi-Fi name and password below. They stay in this sketch.
#if defined(ESP32) || defined(ESP8266)
  #include <ArduinoOTA.h>
#endif
#if defined(ESP8266)
  #include <ESP8266WiFi.h>
  #include <ESP8266WebServer.h>
  ESP8266WebServer server(80);
#else
  #include <WiFi.h>
  #include <WebServer.h>
  WebServer server(80);
#endif
#ifndef LED_BUILTIN
  #define LED_BUILTIN 2
#endif

const char* WIFI_NAME = "your-wifi-name";
const char* WIFI_PASS = "your-wifi-password";
const char* UPLOAD_PASS = "choose-a-password";  // asked for when you upload without a cable

String info() {
  String j = "{\\"app\\":\\"boardlink\\"";
#if defined(ESP32) || defined(ESP8266)
  j += ",\\"ota\\":1";
#endif
#if defined(ESP32)
  j += ",\\"chip\\":\\"" + String(ESP.getChipModel()) + "\\",\\"cores\\":" + String(ESP.getChipCores());
  j += ",\\"mhz\\":" + String(ESP.getCpuFreqMHz()) + ",\\"flash\\":" + String(ESP.getFlashChipSize());
  j += ",\\"heap\\":" + String(ESP.getFreeHeap()) + ",\\"psram\\":" + String(ESP.getPsramSize());
#elif defined(ESP8266)
  j += ",\\"chip\\":\\"ESP8266\\",\\"cores\\":1,\\"mhz\\":" + String(ESP.getCpuFreqMHz());
  j += ",\\"flash\\":" + String(ESP.getFlashChipRealSize()) + ",\\"heap\\":" + String(ESP.getFreeHeap());
#else
  j += ",\\"chip\\":\\"RP2040\\",\\"cores\\":2,\\"mhz\\":" + String(F_CPU / 1000000) + ",\\"heap\\":" + String(rp2040.getFreeHeap());
#endif
  j += ",\\"rssi\\":" + String(WiFi.RSSI()) + ",\\"up\\":" + String(millis() / 1000) + "}";
  return j;
}

void setup() {
  Serial.begin(115200);
  pinMode(LED_BUILTIN, OUTPUT);
  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_NAME, WIFI_PASS);
  while (WiFi.status() != WL_CONNECTED) { delay(400); Serial.print("."); }
  Serial.println();
  Serial.print("Board address: ");
  Serial.println(WiFi.localIP());
  server.on("/boardlink", []() { server.send(200, "application/json", info()); });
  server.on("/blink", []() {
    server.send(200, "text/plain", "ok");
    for (int i = 0; i < 10; i++) { digitalWrite(LED_BUILTIN, i % 2); delay(120); }
  });
  server.begin();
#if defined(ESP32) || defined(ESP8266)
  ArduinoOTA.setPassword(UPLOAD_PASS);
  ArduinoOTA.begin();
#endif
}

void loop() {
  server.handleClient();
#if defined(ESP32) || defined(ESP8266)
  ArduinoOTA.handle();
#endif
}
`;
if (typeof module !== "undefined") module.exports = { USB, DRIVER, CHIPS, FLASHMAKER, URLS, BOARDS, boardById, OUIMAP, addRows, byName, searchBoards, BYUSB, DB, STMID, LINK_SKETCH };
