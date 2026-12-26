// Whole projects that RoboCode can plan: parts, steps and tested sketches. Data and small text functions only.
// steps: [title, what happens, how]. how: "ask:..." is a request for the code writer, "sk:..." is a tested sketch below, "wire:..." opens one part's wiring, "" is hands-on work.
const BUILDS = [
  { id: "phone", n: "phone", t: "Your own phone", rx: /\b(smart ?phone|mobile ?phone|cell ?phone|mobile|phone|handset|telephone)\b/, lvl: 3, time: "4 to 6 weekends", board: "esp32",
    say: "a phone that really calls and texts with a SIM card, with your own keypad and screen",
    parts: [["ESP32 board", "the brain", 1], ["4G SIM module, A7670C, with MIC and SPK pins and an antenna", "makes the calls and texts", 1], ["Small OLED screen, SSD1306, I2C", "shows the number and who is calling", 1], ["4x4 keypad", "to dial", 1], ["Small 8 ohm speaker and an electret microphone", "to hear and talk", 1], ["SIM card with calls, PIN lock turned off", "joins the network", 1], ["Strong 5 V supply, 2 A or more", "the SIM module takes big gulps of power", 1], ["Breadboard and jumper wires", "joins it all", 1]],
    steps: [["Make the screen say hello", "The OLED shows \"My phone\". Now you know the screen works.", "ask:show \"My phone\" on an oled"], ["Type a number on the keypad", "Press keys and see them on the screen, with a delete key.", "sk:keypad"], ["Wake up the SIM module", "The board finds the module, then shows the signal and the network name.", "sk:simtest"], ["Send a text message", "Press the BOOT button and your phone texts a number you choose.", "sk:simtext"], ["Make and take a call", "Type D and a number to dial, A to answer, H to hang up.", "sk:simcall"], ["Put it all together", "One program: dial, call, answer, hang up, and see who is calling.", "sk:phone"], ["Give it a body", "Move the parts to a small box, and power it from a USB power bank.", ""]],
    care: ["Power the SIM module from the strong 5 V supply, not from the ESP32's pins. Join the grounds.", "A cheap SIM800L module only works where 2G still runs, and Jio has no 2G. Ask your SIM company before you buy one.", "Keep a normal phone for emergencies. This one is for learning."],
    easy: "Start with the screen today. You only need the ESP32 and the OLED for step 1." },
  { id: "car", n: "robot car", t: "Robot car", rx: /\b(robot(ic)? car|robo ?car|rc car|remote (control(led)? )?car|smart car|car robot|rover|obstacle (avoiding|avoider)( robot| car)?|car|robot)\b/, lvl: 2, time: "1 or 2 weekends", board: "esp32",
    say: "a small car you drive from your phone, that can also dodge walls by itself",
    parts: [["ESP32 board (an Uno works too, without phone control)", "the brain", 1], ["2-wheel or 4-wheel robot chassis with yellow motors", "the body", 1], ["L298N or TB6612 motor driver", "gives the motors their power", 1], ["Distance sensor, HC-SR04", "sees walls", 1], ["Battery holder with 4 to 6 AA cells", "feeds the motors", 1], ["Switch and jumper wires", "joins it all", 1]],
    steps: [["Build the body", "Screw on the motors, the wheels and the battery holder.", ""], ["Make the wheels turn", "Both motors go forward, back, left and right. Swap a motor's two wires if it turns the wrong way.", "wire:motor"], ["Teach it to dodge walls", "The distance sensor stops the car before it hits something.", "ask:make a robot car that avoids obstacles"], ["Drive it from your phone", "The car makes a web page with arrows. Your phone opens it over Wi-Fi.", "ask:make a robot car driven from a phone"], ["Add your own trick", "Lights, a horn, or following a black line.", "ask:make a line follower robot"]],
    care: ["Never power the motors from the board. Use the battery pack, and join the grounds.", "The HC-SR04's ECHO pin gives 5 V. On an ESP32, use two resistors to bring it down."],
    easy: "No chassis yet? Do step 2 on the table with one motor." },
  { id: "home", n: "smart home", t: "Smart home", rx: /\b(smart (home|house|room|light(s|ing)?|switch(es)?)|home automation|automat(e|ic|ed) (my )?(home|house|room|lights?))\b/, lvl: 2, time: "2 weekends", board: "esp32",
    say: "a small hub that shows the room's temperature, switches a lamp from your phone, and tells you when a door opens",
    parts: [["ESP32 board", "the hub", 1], ["DHT22 sensor", "temperature and humidity", 1], ["Movement sensor, PIR HC-SR501", "sees people", 1], ["Magnetic door switch", "knows if the door is open", 1], ["Relay module that says 3.3 V trigger", "switches a low-voltage lamp or fan", 1], ["Buzzer", "beeps for the door", 1], ["Breadboard and jumper wires", "joins it all", 1]],
    steps: [["Read the room", "See the temperature and humidity on the screen of your computer.", "ask:read temperature and humidity with a dht22"], ["Switch something from your phone", "Your phone opens a page and turns the relay on and off.", "ask:make a web page to control a relay"], ["Light that sees you", "The lamp comes on when someone moves, and goes off after a minute.", "ask:turn on a relay for 60 seconds when someone moves"], ["Door alarm", "It beeps when the door opens.", "sk:door"], ["Put it all together", "One page on your phone shows everything and has the switches.", "sk:home"]],
    care: ["Use the relay only for low-voltage things, such as a 12 V lamp or a 5 V fan.", "For anything on wall power, buy a certified smart plug. Mains wiring is work for an electrician."],
    easy: "Start with step 1. You only need the ESP32 and the DHT22." },
  { id: "game", n: "game", t: "Pocket game", rx: /\b(video ?games?|game ?console|handheld( game)?|arcade|game ?boy|(?<!\b(snake|simon|says|pong|dino|jump|toe|reaction|memory|quiz|guess|guessing|number|button|tic tac toe) )(a|my|own|the|pocket|small|mini) game|^ ?games? ?$)\b/, lvl: 1, time: "1 weekend", board: "esp32",
    say: "a pocket game with a tiny screen, two buttons and sounds",
    parts: [["ESP32, Uno or Nano board", "runs the game", 1], ["Small OLED screen, SSD1306, I2C", "the screen", 1], ["Push buttons", "left and right", 2], ["Buzzer", "sounds", 1], ["Breadboard and jumper wires", "joins it all", 1]],
    steps: [["Test the buttons", "Press a button and see it on your computer.", "ask:count button presses"], ["Draw on the screen", "Your name shows up on the OLED.", "ask:show \"Player 1\" on an oled"], ["Play Star Dodger", "Rocks fall from the top. Move left and right, and see how long you last.", "sk:dodger"], ["Make it yours", "Change the speed, the shapes and the sounds.", ""]],
    care: ["Share GND between the screen, the buttons and the board."],
    easy: "Only a button and a light at home? Ask me for a reaction game. It needs nothing else." },
  { id: "toy", n: "toy", t: "Desk pet", rx: /\b(toys?|desk pet|robot pet|digital pet|pet robot|robot (face|eyes)|tamagotchi|emo robot|companion robot)\b/, lvl: 1, time: "1 weekend", board: "esp32",
    say: "a little desk pet with blinking eyes that smiles and squeaks when you pat it",
    parts: [["ESP32, Uno or Nano board", "the brain", 1], ["Small OLED screen, SSD1306, I2C", "its eyes", 1], ["Touch sensor, TTP223 (or a push button)", "feels your pat", 1], ["Buzzer", "its voice", 1], ["Small box or paper cup", "its body", 1]],
    steps: [["Wake up the screen", "The OLED says hello.", "ask:show \"Hello\" on an oled"], ["Give it eyes and feelings", "It blinks and looks around. Pat it and it smiles and squeaks. Leave it alone and it falls asleep.", "sk:pet"], ["Build its body", "Cut a window for the eyes and hide the wires inside.", ""], ["Teach it a new trick", "Make it dance with a servo, or get grumpy in the dark.", "ask:make a servo wave when i press a button"]],
    care: ["Keep small parts and button batteries away from very young children."],
    easy: "No touch sensor? A push button works too." },
  { id: "weather", n: "weather station", t: "Weather station", rx: /\bweather (station|monitor)\b/, lvl: 1, time: "1 weekend", board: "esp32", say: "a station that shows temperature, humidity and air pressure on a screen and on your phone",
    parts: [["ESP32 board", "the brain", 1], ["BME280 sensor", "temperature, humidity, pressure", 1], ["Small OLED screen, SSD1306", "shows the weather", 1], ["Rain sensor", "optional", 1], ["Box with holes for air", "keeps it dry", 1]],
    steps: [["Read the air", "See the numbers on your computer.", "ask:read temperature humidity and pressure with a bme280"], ["Show them on a screen", "The OLED shows the weather.", "ask:show temperature and humidity from a bme280 on an oled"], ["See them on your phone", "The board makes a web page.", "ask:show temperature and humidity on a web page"], ["Put it outside", "Shade it from sun and rain, or the numbers will be wrong.", ""]],
    care: ["Many sensors sold as BME280 are BMP280, which cannot measure humidity."], easy: "A DHT22 works too, without the pressure." },
  { id: "plant", n: "plant waterer", t: "Plant waterer", rx: /\b(plant (water(er|ing)|monitor|care)|water(ing)? (my |the )?plants?|smart (garden|pot|farm(ing)?)|auto(matic)? (watering|irrigation)|irrigation)\b/, lvl: 1, time: "1 weekend", board: "esp32", say: "a pot that waters itself when the soil gets dry",
    parts: [["ESP32, Uno or Nano board", "the brain", 1], ["Soil sensor, the black capacitive type", "feels the soil", 1], ["Small 5 V pump and tube", "moves the water", 1], ["Relay module or MOSFET module", "switches the pump", 1], ["5 V supply for the pump", "power", 1], ["Water jar", "", 1]],
    steps: [["Read the soil", "Note the number in dry soil and in wet soil.", "ask:read soil moisture"], ["Test the pump", "Run it for 2 seconds in a bowl of water.", "ask:turn on a pump for 2 seconds"], ["Join them", "The pump runs when the soil is dry.", "ask:turn on a pump when the soil is dry"], ["Watch it for a few days", "Change the limit until your plant is happy.", ""]],
    care: ["Keep the board and the relay above the water, never under it.", "Give the pump its own 5 V supply."], easy: "Start with only the sensor." },
  { id: "line", n: "line follower", t: "Line follower", rx: /\bline (follow(er|ing)|tracker|tracking)\b/, lvl: 2, time: "1 weekend", board: "uno", say: "a robot that follows a black line on the floor",
    parts: [["Uno, Nano or ESP32 board", "the brain", 1], ["2-wheel robot chassis with motors", "the body", 1], ["L298N or TB6612 motor driver", "motor power", 1], ["Infrared line sensors, TCRT5000", "see the line", 2], ["Battery pack", "motor power", 1], ["Black tape on a white floor", "the track", 1]],
    steps: [["Build the body", "Put the sensors at the front, about 1 cm above the floor.", ""], ["Make the wheels turn", "Check that both motors go forward.", "wire:motor"], ["Follow the line", "It turns towards the side that sees black.", "ask:make a line follower robot"], ["Make it faster", "Raise the speed until it loses the line, then go back a little.", ""]],
    care: ["Bright sunlight confuses the sensors."], easy: "Start with a straight line, then add gentle curves." },
  { id: "arm", n: "robot arm", t: "Robot arm", rx: /\brobot(ic)? (arm|hand|claw|gripper)\b/, lvl: 2, time: "2 weekends", board: "uno", say: "an arm with 4 joints that you move with knobs",
    parts: [["Uno, Nano or ESP32 board", "the brain", 1], ["4-servo arm kit, or cardboard and glue", "the arm", 1], ["Servo motors, SG90 or MG90S", "the joints", 4], ["Knobs (10k potentiometers)", "your controls", 4], ["5 V supply, 3 A", "servo power", 1]],
    steps: [["Move one servo", "It sweeps from side to side.", "ask:sweep a servo"], ["Move it with a knob", "The servo copies your hand.", "ask:control a servo with a knob"], ["Build the arm", "Set every servo to 90 degrees before you screw it on.", ""], ["Move all the joints", "One knob for each joint.", "sk:arm4"]],
    care: ["Four servos need their own 5 V supply. From USB, the board will restart."], easy: "One servo and one knob make a good first evening." },
  { id: "drone", n: "drone", t: "Drone", rx: /\b(drones?|quad ?copter|flying robot)\b/, lvl: 3, time: "2 months or more", board: "esp32", say: "a small drone. It's the hardest project here, so we start on the ground",
    parts: [["Ready-made ESP32 drone kit, such as an ESP-Drone or a small brushed frame", "far safer than starting from loose parts", 1], ["Motion sensor, MPU6050 (often in the kit)", "balance", 1], ["Spare propellers", "you will break some", 4], ["Protected 1-cell LiPo battery and its proper charger", "power", 1]],
    steps: [["Feel the tilt", "Tilt the sensor in your hand and see the angle.", "ask:read tilt with an mpu6050"], ["Learn balance on the ground", "Try a drone in the simulator first. Crashing is free there.", ""], ["Build the kit", "Fit the motors as the kit shows. Two turn left, two turn right.", ""], ["Test without propellers", "Check every motor and its direction.", ""], ["First flight", "Outdoors or in a big empty room, low and slow.", ""]],
    care: ["Take the propellers off for every test on the table. They cut fingers.", "Charge LiPo batteries only with their own charger, on a surface that can't burn, while you watch.", "Know the drone rules of your country before you fly outside. In India, look up the DGCA rules for nano drones."], easy: "Start with step 1. The MPU6050 is cheap and teaches the main idea." },
  { id: "watch", n: "smartwatch", t: "Smartwatch", rx: /\bsmart ?watch|\b(wrist ?)?watch\b(?! (for|out|tv|the))|\bfitness band\b/, lvl: 2, time: "2 weekends", board: "c3", say: "a watch that gets the time from the internet and counts your steps",
    parts: [["Small ESP32-C3 or ESP32-S3 board", "the brain", 1], ["Small OLED or round screen", "the face", 1], ["Motion sensor, MPU6050", "counts steps", 1], ["Protected LiPo battery with a charger board", "power", 1], ["Strap and a small case", "", 1]],
    steps: [["Show the time", "The board gets it over Wi-Fi.", "ask:show the time on an oled"], ["Count shakes", "The motion sensor feels each step.", "ask:read tilt with an mpu6050"], ["Make it small", "Solder thin wires in place of the breadboard. Ask an adult for the soldering.", ""], ["Add the battery", "Use a protected battery and a proper charger board.", ""]],
    care: ["Never squeeze, bend or pierce a LiPo battery."], easy: "Build it big on a breadboard first." },
  { id: "camera", n: "security camera", t: "Camera or video doorbell", rx: /\b(security|spy|wifi|smart|cctv)? ?(camera|video doorbell|smart doorbell)\b/, lvl: 2, time: "1 weekend", board: "esp32cam", say: "a small Wi-Fi camera that you watch in your browser",
    parts: [["ESP32-CAM board", "camera and brain", 1], ["USB programmer (FTDI or the MB base)", "to upload code", 1], ["5 V supply, 2 A", "it needs steady power", 1], ["microSD card", "optional, saves pictures", 1]],
    steps: [["Upload the camera example", "In the Arduino examples it is called CameraWebServer.", ""], ["Watch it on your phone", "Open the address it sends in Board messages.", ""], ["Add a button or a movement sensor", "It takes a picture when someone comes.", "ask:turn on an led when someone moves"]],
    care: ["Put cameras only where people know about them. Don't film neighbours or bathrooms.", "Choose a strong Wi-Fi password, or strangers could watch too."], easy: "Buy the ESP32-CAM with the MB base. It has USB, so uploading is simple." },
  { id: "lock", n: "door lock", t: "Card door lock", rx: /\b(smart |rfid |digital |electronic |fingerprint )?(door ?lock|lock box|safe box|access control)\b/, lvl: 2, time: "1 weekend", board: "uno", say: "a box or cupboard that opens only for your card",
    parts: [["Uno, Nano or ESP32 board", "the brain", 1], ["Card reader, RFID RC522", "reads the card", 1], ["Servo motor", "moves the latch", 1], ["Buzzer and 2 LEDs", "yes and no", 1]],
    steps: [["Read your card", "Its number shows in Board messages.", "wire:rfid"], ["Open for one card", "The servo turns for your card only.", "ask:turn a servo when my rfid card is shown"], ["Build the latch", "A servo arm can hold a small cupboard door.", ""]],
    care: ["Use it for a box or a cupboard, not for the front door. If the power fails, people could be locked in or out.", "RC522 works on 3.3 V only."], easy: "Start by reading any metro or office card." },
  { id: "alarm", n: "alarm", t: "Room alarm", rx: /\b(burglar|intruder|motion|door|room|security) alarm\b/, lvl: 1, time: "an afternoon", board: "uno", say: "an alarm that beeps when someone comes in",
    parts: [["Any Arduino or ESP32 board", "the brain", 1], ["Movement sensor, PIR", "sees people", 1], ["Buzzer", "the alarm", 1], ["Push button", "switches it off", 1]],
    steps: [["See movement", "Wave your hand and see it on your computer.", "wire:pir"], ["Make it beep", "It beeps for 5 seconds when someone moves.", "ask:beep for 5 seconds when someone moves"], ["Hide it", "Put it by the door.", ""]], care: ["The sensor needs about a minute to settle after power on."], easy: "It's a good first project." },
  { id: "clock", n: "clock", t: "Clock", rx: /\b(digital |alarm |led |desk |internet )?clock\b/, lvl: 1, time: "an afternoon", board: "esp32", say: "a clock that sets itself over Wi-Fi",
    parts: [["ESP32 or ESP8266 board", "gets the time", 1], ["Small OLED or LCD screen", "shows it", 1], ["Buzzer", "for an alarm", 1]],
    steps: [["Test the screen", "It says hello.", "ask:show \"Hello\" on an oled"], ["Show the time", "The board asks a time server over Wi-Fi.", "ask:make a clock on an oled"], ["Give it a case", "A small box or a 3D print.", ""]], care: ["It needs Wi-Fi when it starts. For a clock without Wi-Fi, add a DS3231 clock module."], easy: "" },
  { id: "speaker", n: "Bluetooth speaker", t: "Speaker or music player", rx: /\b(bluetooth |wireless |smart )?(speaker|music player|mp3 player|boom ?box|radio)\b/, lvl: 2, time: "1 weekend", board: "esp32", say: "a speaker that plays music from your phone",
    parts: [["Classic ESP32 board (not S3, C3 or C6)", "only this one plays Bluetooth music", 1], ["MAX98357A sound module", "turns data into sound", 1], ["Speaker, 4 or 8 ohm, 3 W", "", 1], ["5 V supply, 1 A", "", 1]],
    steps: [["Make a beep", "Test the board with a buzzer first.", "ask:play a tune on a buzzer"], ["Join the sound module", "Three data wires: BCLK, LRC and DIN.", ""], ["Play from your phone", "Use the library ESP32-A2DP. Its first example is a ready speaker.", ""], ["Build the box", "A closed box sounds much better.", ""]], care: ["Start with the volume low."], easy: "" },
  { id: "walkie", n: "walkie-talkie", t: "Walkie-talkie", rx: /\b(walkie ?-?talkies?|two way radio|intercom)\b/, lvl: 3, time: "2 weekends", board: "esp32", say: "two boards that send messages to each other without internet",
    parts: [["ESP32 boards", "one for each person", 2], ["Push buttons", "to talk", 2], ["Buzzers", "to hear", 2], ["I2S microphones and MAX98357A modules", "later, for real voice", 2]],
    steps: [["Send a beep", "Press a button on one board and the other one beeps. It uses ESP-NOW, which needs no router.", "sk:espnow"], ["Send short texts", "Type in Board messages and it shows on the other board.", "sk:espnow"], ["Add voice", "This is the hard part. Do it when the first steps work well.", ""]], care: ["Both boards must be ESP32 or ESP8266."], easy: "Morse code with step 1 is already great fun." },
  { id: "laptop", n: "laptop", t: "Small laptop", rx: /\b(laptop|cyber ?deck|mini computer|tablet|notebook computer|pc)\b/, lvl: 2, time: "2 weekends", board: "pi4", say: "a small computer you can carry, built around a Raspberry Pi",
    parts: [["Raspberry Pi 4 or 5", "the computer", 1], ["5 to 7 inch HDMI or DSI screen", "", 1], ["Small keyboard with a touchpad", "", 1], ["microSD card, 32 GB", "holds the system", 1], ["USB-C power bank that gives 5 V, 3 A", "battery", 1], ["Case, 3D printed or a lunch box", "", 1]],
    steps: [["Start the Pi", "Write Raspberry Pi OS to the card with Raspberry Pi Imager.", ""], ["Add the screen and keyboard", "Test it all on the table.", ""], ["Run it from the power bank", "Check that no low-power warning shows.", ""], ["Build the case", "Leave holes for air, because the Pi gets warm.", ""]], care: ["Use a ready-made power bank. Don't open or build lithium battery packs."], easy: "" },
  { id: "mirror", n: "smart mirror", t: "Smart mirror", rx: /\b(smart|magic) mirror\b/, lvl: 2, time: "2 weekends", board: "pi4", say: "a mirror that shows the time, the weather and your calendar",
    parts: [["Raspberry Pi 3, 4 or 5", "the computer", 1], ["Old monitor", "behind the glass", 1], ["Two-way mirror or dark film on glass", "", 1], ["Wooden frame", "", 1]],
    steps: [["Set up the Pi", "Raspberry Pi OS on a microSD card.", ""], ["Install MagicMirror²", "It's free software made for this.", ""], ["Build the frame", "Monitor at the back, mirror in front.", ""]], care: ["Leave the monitor's own power supply closed. It holds dangerous voltage."], easy: "" },
  { id: "dog", n: "robot dog", t: "Walking robot", rx: /\b(robot dog|robo ?dog|quadruped|humanoid|walking robot|spider robot|hexapod|biped)\b/, lvl: 3, time: "1 to 2 months", board: "esp32", say: "a four-legged robot that walks",
    parts: [["ESP32 board", "the brain", 1], ["PCA9685 servo driver", "moves many servos", 1], ["Servo motors, MG90S", "2 or 3 for each leg", 8], ["3D printed or laser-cut legs", "", 1], ["5 V supply, 5 A", "servo power", 1]],
    steps: [["Move one servo", "It sweeps from side to side.", "ask:sweep a servo"], ["Build one leg", "Two servos: one lifts, one swings.", ""], ["Build all four", "Set all servos to 90 degrees before you fix them.", ""], ["Learn to walk", "Move two opposite legs together, then the other two.", ""]], care: ["Eight servos need a strong supply of their own."], easy: "A robot car teaches the same ideas and is much easier." },
  { id: "display", n: "LED display", t: "LED display", rx: /\b(led (matrix|cube|display|sign|board|strip project)|scrolling (text|display)|name (board|plate) with leds)\b/, lvl: 1, time: "an afternoon", board: "uno", say: "a display with colour lights",
    parts: [["Any Arduino or ESP32 board", "the brain", 1], ["WS2812B strip or 8x8 matrix", "the lights", 1], ["5 V supply, 2 A or more", "for more than 8 lights", 1]], steps: [["Light it up", "A rainbow runs along the strip.", "ask:make a rainbow on a neopixel strip"], ["Control it", "Press a button to change it.", "ask:turn on a neopixel strip when i press a button"], ["Hide it behind paper", "White paper makes the light soft.", ""]], care: ["Every light can take 60 mA at full white. Keep the brightness low on USB power."], easy: "" },
  { id: "radar", n: "radar", t: "Radar", rx: /\b(radar|sonar scanner)\b/, lvl: 1, time: "an afternoon", board: "uno", say: "a scanner that turns and measures distance, like a ship's radar", parts: [["Uno or ESP32 board", "the brain", 1], ["Distance sensor, HC-SR04", "the ear", 1], ["Servo motor", "turns it", 1]], steps: [["Measure distance", "See the numbers on your computer.", "ask:measure distance with an ultrasonic sensor"], ["Turn it", "The servo sweeps from side to side.", "ask:sweep a servo"], ["Join them", "It sends angle and distance together. Look at them in Live graph.", "sk:radar"]], care: ["On a 3.3 V board, bring the ECHO pin down with two resistors."], easy: "" },
  { id: "gps", n: "GPS tracker", t: "GPS tracker", rx: /\b(gps|location|vehicle|bike|car) track(er|ing)\b|\btracker\b/, lvl: 2, time: "1 weekend", board: "esp32", say: "a tracker that knows where it is", parts: [["ESP32 or Uno board", "the brain", 1], ["GPS module, NEO-6M", "finds the place", 1], ["4G SIM module, A7670C", "sends it to you", 1]], steps: [["Find your place", "Put it near a window. The first fix can take several minutes.", "sk:gps"], ["Send it by text", "The SIM module sends a map link.", "sk:simtext"], ["Give it power", "A USB power bank is enough.", ""]], care: ["Track only your own things, or people who have agreed to it."], easy: "" },
  { id: "bin", n: "smart dustbin", t: "Smart dustbin", rx: /\bsmart (dust ?bin|bin|trash can)\b|\bauto(matic)? (dust ?bin|bin)\b/, lvl: 1, time: "an afternoon", board: "uno", say: "a bin that opens when your hand comes near", parts: [["Any Arduino or ESP32 board", "the brain", 1], ["Distance sensor, HC-SR04", "sees your hand", 1], ["Servo motor", "lifts the lid", 1], ["Small bin with a light lid", "", 1]], steps: [["See a hand", "Measure the distance.", "ask:measure distance with an ultrasonic sensor"], ["Open the lid", "The servo turns when something is closer than 20 cm.", "ask:turn a servo when something is closer than 20 cm"], ["Fix the servo to the lid", "A bit of string from the servo arm to the lid works well.", ""]], care: [], easy: "" },
  { id: "attendance", n: "attendance system", t: "Attendance system", rx: /\battendance( system| machine)?\b/, lvl: 2, time: "1 weekend", board: "esp32", say: "a reader that notes who came, with a card for each person", parts: [["ESP32 board", "the brain", 1], ["Card reader, RFID RC522", "", 1], ["Cards or tags", "one for each person", 5], ["Small OLED screen", "shows the name", 1], ["Buzzer", "", 1]], steps: [["Read the cards", "Write down each card's number.", "wire:rfid"], ["Say who it is", "The screen shows the name for each card.", "sk:names"], ["Keep the list", "Save the messages with the time, or send them to a web page.", "ask:show the last rfid card on a web page"]], care: ["Tell people what you store about them, and keep it private."], easy: "" },
  { id: "voice", n: "voice assistant", t: "Voice assistant", rx: /\b(voice (assistant|control(led)?)|my own (alexa|siri|jarvis)|jarvis|alexa)\b/, lvl: 3, time: "1 month", board: "s3", say: "a small box that hears a few words and does things", parts: [["ESP32-S3 board with 8 MB PSRAM", "strong enough to hear words", 1], ["I2S microphone, INMP441", "its ear", 1], ["MAX98357A sound module and a speaker", "its voice", 1]], steps: [["Clap to switch", "A sound sensor turns a light on. It's the simple start.", "ask:turn on an led when there is a loud sound"], ["Hear real words", "Espressif's ESP-SR finds a few fixed words on the S3 without internet.", ""], ["Answer back", "Play short recorded sounds through the speaker.", ""]], care: ["Tell people in the room that it is listening."], easy: "Voice typing for me is already in CircuitFlow. Press the microphone beside the message box." },
  { id: "piano", n: "piano", t: "Little piano", rx: /\b(piano|keyboard instrument|synth(esi[sz]er)?|fruit piano|drum machine)\b/, lvl: 1, time: "an afternoon", board: "uno", say: "a piano with buttons, or even bananas for keys", parts: [["Uno, Nano or ESP32 board", "the brain", 1], ["Push buttons", "the keys", 5], ["Buzzer", "the sound", 1]], steps: [["Play a tune", "The buzzer plays a scale.", "ask:play a tune on a buzzer"], ["Play it yourself", "Each button plays its own note.", "sk:piano"], ["Try fruit", "On an ESP32, touch pins can feel a banana.", ""]], care: [], easy: "" },
  { id: "gasalarm", n: "gas or smoke alarm", t: "Gas or smoke alarm", rx: /\b(gas|smoke|fire|lpg)( leak)? (alarm|detector|sensor project)\b/, lvl: 1, time: "an afternoon", board: "uno", say: "a model of a gas alarm, to learn how it works", parts: [["Any Arduino or ESP32 board", "", 1], ["Gas sensor, MQ-2 or MQ-5", "", 1], ["Buzzer and a red LED", "", 1]], steps: [["Warm it up", "The sensor needs some minutes to settle.", "ask:read a gas sensor"], ["Make it beep", "It beeps when the number goes over your limit.", "ask:beep when gas is above 40"]], care: ["This is for learning only. For your home, buy a certified gas or smoke alarm.", "Never test it with real leaking gas or a flame near gas."], easy: "" },
  { id: "printer", n: "3D printer", t: "3D printer or drawing machine", rx: /\b(3d printer|cnc( machine)?|plotter|drawing (machine|robot)|laser engraver)\b/, lvl: 3, time: "1 to 2 months", board: "uno", say: "a machine that moves a tool exactly. A pen plotter is the best first one", parts: [["Uno board with a CNC shield", "the brain", 1], ["A4988 or DRV8825 drivers", "move the motors", 3], ["NEMA 17 stepper motors", "", 2], ["Small servo", "lifts the pen", 1], ["Rails, belts and a 12 V supply", "", 1]], steps: [["Turn one stepper", "It makes exact steps.", "sk:stepper"], ["Build the frame", "Two directions, one pen.", ""], ["Load GRBL", "Free firmware that reads drawings.", ""], ["Draw", "Start with a square.", ""]], care: ["Never watch a laser without proper glasses. Start with a pen.", "Unplug the 12 V supply before you change motor wires. It kills the drivers."], easy: "For a real 3D printer, a kit costs less than the loose parts." },
  { id: "sat", n: "mini satellite", t: "CanSat", rx: /\b(satellite|can ?sat|high altitude balloon|rocket)\b/, lvl: 3, time: "1 to 2 months", board: "esp32", say: "a CanSat: a satellite in a drinks can that sends numbers while it falls with a parachute", parts: [["Small ESP32 or Nano board", "the brain", 1], ["BMP280 or BME280 sensor", "height and temperature", 1], ["Motion sensor, MPU6050", "how it falls", 1], ["LoRa modules, 865 to 867 MHz in India", "send the numbers", 2], ["Parachute from strong cloth", "", 1]], steps: [["Read height", "The air pressure tells you how high you are.", "ask:read temperature and pressure with a bme280"], ["Feel the fall", "", "ask:read tilt with an mpu6050"], ["Send it by radio", "One LoRa module in the can, one on your computer.", ""], ["Drop it", "From a safe place, with an adult.", ""]], care: ["Rockets need trained people and permission. Join a school or club programme for those."], easy: "" },
  { id: "speed", n: "calculator", t: "Calculator", rx: /\b(calculator)\b/, lvl: 1, time: "an afternoon", board: "esp32", say: "a pocket calculator with a keypad and a screen", parts: [["ESP32 or Uno board", "", 1], ["4x4 keypad", "", 1], ["Small OLED screen", "", 1]], steps: [["Read the keypad", "Press keys and see them on the screen.", "sk:keypad"], ["Do the maths", "Add, take away, multiply and divide.", "sk:calc"]], care: [], easy: "" }
];

const WANTS = /\b(build|make|create|design|assemble|construct|develop|invent|start|do|banana|banani|bana|banao|bnana|bnani)\b/i;
// "i want to build a phone" gives the phone. "turn on a light from my phone" does not.
function buildIn(q) {
  const s = " " + String(q).toLowerCase().replace(/[^a-z0-9'²\- ]+/g, " ").replace(/\s+/g, " ").trim() + " ";
  if (!WANTS.test(s) && (s.trim().split(" ").length > 3 || /\b(best|which|what|buy|price|cost|movie|for|about|why|how)\b/.test(s))) return null;
  const t = s.replace(/\b(from|with|using|on|to|through|via|by|for|of) (my |a |an |the |your |her |his )?(own )?(smart ?|mobile ?|cell ?)?(phone|mobile|laptop|pc|computer|radio|game)\b/g, " ").replace(/\b(phone|laptop|pc) (app|controlled|control|charger|holder|stand|case|speaker|camera|remote)\b/g, " $2 ");
  const hits = BUILDS.map(b => { const m = b.rx.exec(t); return m && m[0].trim() ? [b, m.index, m[0].trim().length] : null; }).filter(Boolean); if (!hits.length) return null;
  // longest name wins, then the first one said. A plain "robot" or "car" loses to anything more exact
  hits.sort((a, b) => b[2] - a[2] || a[1] - b[1]); const [b, at] = hits[0];
  // a request that says what must happen is a sketch, not a whole project
  if (/\b(when|if|whenever|every|blink|sketch|program|code) \b/.test(t) && !/\b(project|from scratch|my own)\b/.test(t)) return null; if (/\b(what|how|why|which|who|where|does|do|is|are|can) (is|are|does|do|the|a|an|i|you)?\b/.test(t.slice(0, 16)) && !/how (do|can|to|should)/.test(t)) return null; return b;
}

/* ---------- tested sketches ---------- */
const espLike = b => /ESP32/i.test(b.chip || ""), avrLike = b => /MEGA(328|168|2560|32U4)|328P/i.test(b.chip || "");
const OLED = `#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
`, OLED_ON = `  if (!screen.begin(SSD1306_SWITCHCAPVCC, 0x3C)) {
    Serial.println(F("Screen not found, check the wires"));
    while (true) delay(100);
  }
  screen.setTextColor(SSD1306_WHITE);
`;
const pinsOf = b => { // pins for the project sketches, for boards with enough of them
  const f = famOf(b), i2 = bus(b) || []; const P = { esp32: { sda: 21, scl: 22, rows: [13, 14, 27, 26], cols: [25, 33, 32, 4], rx: 16, tx: 17, btn: [27, 26], buz: 25, touch: 33, key: 0, dht: 4, pir: 27, door: 26, relay: 25, servo: 25, trig: 27, echo: 26, five: [13, 14, 27, 26, 33] }, s3: { sda: 8, scl: 9, rows: [4, 5, 6, 7], cols: [15, 16, 17, 18], rx: 10, tx: 11, btn: [4, 5], buz: 6, touch: 7, key: 0, dht: 4, pir: 5, door: 6, relay: 7, servo: 6, trig: 4, echo: 5, five: [4, 5, 7, 15, 16] }, uno: { sda: "A4", scl: "A5", rows: [9, 8, 7, 6], cols: [5, 4, 3, 2], rx: 10, tx: 11, btn: [2, 3], buz: 9, touch: 4, key: 2, dht: 4, pir: 5, door: 6, relay: 7, servo: 9, trig: 7, echo: 6, five: [2, 3, 4, 5, 6] } }[f === "mega" ? "uno" : f];
  return P ? { ...P, i2 } : null;
};
const wireOn = (b, p) => espLike(b) ? `  Wire.begin(${p.sda}, ${p.scl});\n` : "";
const simPart = (b, p) => espLike(b) ? { inc: "", obj: `HardwareSerial sim(1);`, begin: s => `sim.begin(${s}, SERIAL_8N1, SIM_RX, SIM_TX)` } : { inc: "#include <SoftwareSerial.h>\n", obj: `SoftwareSerial sim(SIM_RX, SIM_TX);`, begin: s => `sim.begin(${s})` };
const SIM_TALK = (b, p) => { const z = simPart(b, p); return { inc: z.inc, code: `const int SIM_RX = ${p.rx};  // joins TXD on the SIM module
const int SIM_TX = ${p.tx};  // joins RXD on the SIM module
${z.obj}

// Sends a command to the SIM module and gives back its answer
String askSim(const String& command, unsigned long wait = 1000) {
  while (sim.available()) sim.read();
  sim.println(command);
  String answer = "";
  unsigned long start = millis();
  while (millis() - start < wait) {
    while (sim.available()) answer += (char)sim.read();
    if (answer.indexOf("OK\\r") >= 0 || answer.indexOf("ERROR") >= 0) break;
  }
  return answer;
}

// 4G modules talk at 115200, many SIM800L modules at 9600. This finds the right speed.
bool findSim() {
  const long speeds[] = {${espLike(b) ? "115200, 9600" : "9600"}};
  for (long s : speeds) {
    ${z.begin("s")};
    for (int i = 0; i < 6; i++) {
      if (askSim("AT", 500).indexOf("OK") >= 0) return true;
      delay(500);
    }
    sim.end();
  }
  return false;
}
` }; };
const KEYS = p => `#include <Keypad.h>
char keyNames[4][4] = {
  {'1', '2', '3', 'A'},
  {'4', '5', '6', 'B'},
  {'7', '8', '9', 'C'},
  {'*', '0', '#', 'D'}
};
byte rowPins[4] = {${p.rows.join(", ")}};
byte colPins[4] = {${p.cols.join(", ")}};
Keypad keys = Keypad(makeKeymap(keyNames), rowPins, colPins, 4, 4);
`;
const KEYROWS = p => [["Rows, first 4 pins from the left", p.rows.join(", ")], ["Columns, last 4 pins", p.cols.join(", ")]], OROWS = p => [["VCC", "3V3"], ["GND", "GND"], ["SDA", p.sda], ["SCL", p.scl]], SROWS = p => [["TXD", p.rx], ["RXD", p.tx], ["GND", "GND, shared with the board"], ["VIN or 5V", "the strong 5 V supply"]];
const NEEDESP = b => `This step needs an ESP32. The ${b.n} has too little memory or too few pins. Pick an ESP32 on the Code page.`;
// Each gives { title, code, libs, wires, how } or { err }
const SKETCH = {
  keypad: b => { const p = pinsOf(b); if (!p) return { err: NEEDESP(b) }; return { title: "Keypad test", libs: ["Keypad", "Adafruit SSD1306"], wires: [["4x4 keypad", KEYROWS(p)], ["OLED screen", OROWS(p)]], how: "Press keys and they show up on the screen. Press # to delete the last one.", code: `// Type a number on the keypad and see it on the screen
${OLED}${KEYS(p)}
Adafruit_SSD1306 screen(128, 64, &Wire, -1);
String number = "";

void showNumber() {
  screen.clearDisplay();
  screen.setTextSize(1);
  screen.setCursor(0, 0);
  screen.print(F("Type a number"));
  screen.setTextSize(2);
  screen.setCursor(0, 26);
  screen.print(number.length() > 10 ? number.substring(number.length() - 10) : number);
  screen.display();
}

void setup() {
  Serial.begin(115200);
${wireOn(b, p)}${OLED_ON}  showNumber();
}

void loop() {
  char key = keys.getKey();
  if (!key) return;
  if (key == '#') {
    if (number.length()) number.remove(number.length() - 1);
  } else if (number.length() < 15) {
    number += key;
  }
  Serial.println(number);
  showNumber();
}
` }; },
  simtest: b => { const p = pinsOf(b); if (!p) return { err: NEEDESP(b) }; const s = SIM_TALK(b, p); return { title: "SIM module test", libs: [], wires: [["SIM module", SROWS(p)]], how: "Press Start listening. It says when it finds the module, then shows the signal (10 or more is good) and the network.", code: `// Finds the SIM module, then shows the signal and the network
${s.inc}${s.code}
void setup() {
  Serial.begin(115200);
  delay(3000);  // the module needs time to start
  Serial.println(F("Looking for the SIM module..."));
  if (!findSim()) {
    Serial.println(F("No answer. Check its power, the shared GND, and swap the TX and RX wires."));
    while (true) delay(1000);
  }
  Serial.println(F("Found it!"));
  Serial.println(askSim("AT+CPIN?"));  // READY means the SIM card is fine
}

void loop() {
  String signal = askSim("AT+CSQ");
  int at = signal.indexOf("+CSQ: ");
  Serial.print(F("signal:"));
  Serial.println(at >= 0 ? signal.substring(at + 6).toInt() : 0);  // 99 means no signal
  Serial.println(askSim("AT+COPS?"));  // the network's name
  delay(5000);
}
` }; },
  simtext: b => { const p = pinsOf(b); if (!p) return { err: NEEDESP(b) }; const s = SIM_TALK(b, p); return { title: "Send a text message", libs: [], wires: [["SIM module", SROWS(p)]], how: `Put your number in the code first. Then press the ${espLike(b) ? "BOOT button" : "button on pin 2"} to send the message. Your SIM card may charge for each text.`, code: `// Press the button to send a text message
${s.inc}const char MY_NUMBER[] = "+910000000000";  // change this to the number that gets the text
const char MESSAGE[] = "Hello from the phone I built!";
const int BUTTON = ${p.key};${espLike(b) ? "  // the BOOT button on the board" : ""}
${s.code}
bool sendText(const String& number, const String& text) {
  askSim("AT+CMGF=1");  // text mode
  sim.print("AT+CMGS=\\"");
  sim.print(number);
  sim.println("\\"");
  delay(700);
  sim.print(text);
  sim.write(26);  // this key code means send
  String answer = "";
  unsigned long start = millis();
  while (millis() - start < 20000) {
    while (sim.available()) answer += (char)sim.read();
    if (answer.indexOf("+CMGS:") >= 0) return true;
    if (answer.indexOf("ERROR") >= 0) return false;
  }
  return false;
}

void setup() {
  Serial.begin(115200);
  pinMode(BUTTON, INPUT_PULLUP);
  delay(3000);
  Serial.println(findSim() ? F("Ready. Press the button to send.") : F("SIM module not found."));
}

void loop() {
  if (digitalRead(BUTTON) == LOW) {
    Serial.println(F("Sending..."));
    Serial.println(sendText(MY_NUMBER, MESSAGE) ? F("Sent!") : F("Not sent. Check the signal, the number and the SIM card."));
    while (digitalRead(BUTTON) == LOW) delay(10);
  }
}
` }; },
  simcall: b => { const p = pinsOf(b); if (!p) return { err: NEEDESP(b) }; const s = SIM_TALK(b, p); return { title: "Make and take a call", libs: [], wires: [["SIM module", SROWS(p)], ["Speaker and microphone", [["SPK+ and SPK-", "the speaker"], ["MIC+ and MIC-", "the microphone"]]]], how: "Press Start listening. Type D and a number to dial, such as D9876543210. Type A to answer and H to hang up.", code: `// Calls from Board messages: D and a number dials, A answers, H hangs up
${s.inc}${s.code}
void setup() {
  Serial.begin(115200);
  delay(3000);
  if (!findSim()) Serial.println(F("SIM module not found."));
  askSim("AT+CLIP=1");  // show who is calling
  Serial.println(F("Ready. Type D and a number, A or H."));
}

void loop() {
  if (Serial.available()) {
    String line = Serial.readStringUntil('\\n');
    line.trim();
    char what = toupper(line.length() ? line[0] : ' ');
    if (what == 'D') {
      Serial.println("Dialling " + line.substring(1));
      askSim("ATD" + line.substring(1) + ";");
    } else if (what == 'A') {
      askSim("ATA");
      Serial.println(F("Answered"));
    } else if (what == 'H') {
      askSim("AT+CHUP");
      Serial.println(F("Hung up"));
    }
  }
  while (sim.available()) Serial.write(sim.read());  // RING and the caller's number show here
}
` }; },
  phone: b => { const p = pinsOf(b); if (!p || !espLike(b)) return { err: NEEDESP(b) }; const s = SIM_TALK(b, p); return { title: "My phone", libs: ["Keypad", "Adafruit SSD1306"], wires: [["OLED screen", OROWS(p)], ["4x4 keypad", KEYROWS(p)], ["SIM module", SROWS(p)], ["Speaker and microphone", [["SPK+ and SPK-", "the speaker"], ["MIC+ and MIC-", "the microphone"]]]], how: "Type a number, then press **A** to call. **A** also answers, **B** hangs up, **#** deletes, and **D** texts \"On my way!\" to the number you typed.", code: `// My phone: dial, call, answer and text
${OLED}${KEYS(p)}
Adafruit_SSD1306 screen(128, 64, &Wire, -1);
${s.code}
enum Mode { WAITING, CALLING, RINGING, TALKING };
Mode mode = WAITING;
String number = "", caller = "", note = "", line = "";
int signalBars = 0;
unsigned long checked = 0, started = 0, noteAt = 0;

void draw() {
  screen.clearDisplay();
  screen.setTextSize(1);
  screen.setCursor(0, 0);
  screen.print(F("My phone"));
  for (int i = 0; i < 4; i++) {  // signal signalBars
    int h = 3 + i * 2;
    if (i < signalBars) screen.fillRect(108 + i * 5, 9 - h, 3, h, SSD1306_WHITE);
    else screen.drawPixel(109 + i * 5, 8, SSD1306_WHITE);
  }
  screen.drawLine(0, 11, 127, 11, SSD1306_WHITE);
  String big = mode == RINGING ? caller : number;
  if (big.length() > 10) big = big.substring(big.length() - 10);
  screen.setTextSize(2);
  screen.setCursor(0, 22);
  screen.print(big);
  screen.setTextSize(1);
  screen.setCursor(0, 50);
  if (note.length()) screen.print(note);
  else if (mode == WAITING) screen.print(number.length() ? F("A call   D text") : F("Type a number"));
  else if (mode == CALLING) screen.print(F("Calling...  B stop"));
  else if (mode == RINGING) screen.print(F("Ringing! A yes  B no"));
  else {
    unsigned long s = (millis() - started) / 1000;
    screen.print(F("Talking "));
    screen.print(s / 60);
    screen.print(s % 60 < 10 ? F(":0") : F(":"));
    screen.print(s % 60);
  }
  screen.display();
}

void say(const String& text) {
  note = text;
  noteAt = millis();
}

void sendText() {
  say("Sending...");
  draw();
  askSim("AT+CMGF=1");
  sim.println("AT+CMGS=\\"" + number + "\\"");
  delay(700);
  sim.print("On my way!");
  sim.write(26);
  String answer = "";
  unsigned long start = millis();
  while (millis() - start < 15000 && answer.indexOf("+CMGS:") < 0 && answer.indexOf("ERROR") < 0)
    while (sim.available()) answer += (char)sim.read();
  say(answer.indexOf("+CMGS:") >= 0 ? "Text sent" : "Text not sent");
}

// Reads what the module says by itself, such as RING or NO CARRIER
void listen() {
  while (sim.available()) {
    char c = sim.read();
    if (c != '\\n') {
      if (c != '\\r') line += c;
      continue;
    }
    if (line.startsWith("RING") && mode == WAITING) {
      mode = RINGING;
      caller = "Unknown";
    }
    if (line.startsWith("+CLIP:")) {
      int a = line.indexOf('"'), z = line.indexOf('"', a + 1);
      if (z > a + 1) caller = line.substring(a + 1, z);
    }
    if (line.startsWith("CONNECT") || line.startsWith("VOICE CALL: BEGIN")) {
      mode = TALKING;
      started = millis();
    }
    if (line.startsWith("NO CARRIER") || line.startsWith("BUSY") || line.startsWith("NO ANSWER") || line.startsWith("VOICE CALL: END")) {
      if (mode != WAITING) say("Call ended");
      mode = WAITING;
    }
    line = "";
  }
}

void setup() {
  Serial.begin(115200);
${wireOn(b, p)}${OLED_ON}  say("Starting...");
  draw();
  delay(3000);
  say(findSim() ? "Ready" : "No SIM module");
  askSim("AT+CLIP=1");
}

void loop() {
  listen();
  char key = keys.getKey();
  if (key == 'A' && mode == WAITING && number.length() > 2) {
    askSim("ATD" + number + ";");
    mode = CALLING;
  } else if (key == 'A' && mode == RINGING) {
    askSim("ATA");
    mode = TALKING;
    started = millis();
  } else if (key == 'B') {
    if (mode == WAITING) number = "";
    else askSim("AT+CHUP");
    mode = WAITING;
  } else if (key == 'D' && mode == WAITING && number.length() > 2) {
    sendText();
  } else if (key == '#' && number.length()) {
    number.remove(number.length() - 1);
  } else if (key == '*' && number.length() == 0) {
    number = "+";
  } else if (key >= '0' && key <= '9' && number.length() < 15) {
    number += key;
  }
  if (note.length() && millis() - noteAt > 3000) note = "";
  if (mode == WAITING && millis() - checked > 10000) {  // look at the signal now and then
    checked = millis();
    String s = askSim("AT+CSQ", 300);
    int at = s.indexOf("+CSQ: "), v = at >= 0 ? s.substring(at + 6).toInt() : 0;
    signalBars = v == 99 ? 0 : constrain(v / 6, 0, 4);
  }
  static unsigned long drawn = 0;
  if (key || millis() - drawn > 200) {
    drawn = millis();
    draw();
  }
}
` }; },
  dodger: b => { const p = pinsOf(b); if (!p) return { err: "I have this game for ESP32, ESP32-S3, Uno, Nano and Mega boards. Pick one on the Code page." }; return { title: "Star Dodger", libs: ["Adafruit SSD1306"], wires: [["OLED screen", OROWS(p)], ["Left button", [["One leg", p.btn[0]], ["Other leg", "GND"]]], ["Right button", [["One leg", p.btn[1]], ["Other leg", "GND"]]], ["Buzzer", [["Long leg (+)", p.buz], ["Short leg (-)", "GND"]]]], how: "Move left and right to dodge the rocks. They fall faster and faster. After a crash, press a button to play again.", code: `// Star Dodger: move left and right, don't hit the rocks
${OLED}
const int LEFT_BUTTON = ${p.btn[0]};
const int RIGHT_BUTTON = ${p.btn[1]};
const int BUZZER = ${p.buz};
const int ROCKS = 5;

Adafruit_SSD1306 screen(128, 64, &Wire, -1);
int shipX = 60, score = 0, best = 0;
int rockX[ROCKS];
float rockY[ROCKS], speedNow = 1.0;
bool playing = false;

void newRock(int i) {
  rockX[i] = random(0, 122);
  rockY[i] = random(-60, -4);
}

void startGame() {
  score = 0;
  speedNow = 1.0;
  shipX = 60;
  for (int i = 0; i < ROCKS; i++) newRock(i);
  playing = true;
}

void setup() {
  Serial.begin(115200);
  pinMode(LEFT_BUTTON, INPUT_PULLUP);
  pinMode(RIGHT_BUTTON, INPUT_PULLUP);
${wireOn(b, p)}${OLED_ON}  randomSeed(micros());
}

void loop() {
  bool left = digitalRead(LEFT_BUTTON) == LOW, right = digitalRead(RIGHT_BUTTON) == LOW;
  screen.clearDisplay();

  if (!playing) {
    screen.setTextSize(2);
    screen.setCursor(4, 4);
    screen.print(F("Star Dodge"));
    screen.setTextSize(1);
    screen.setCursor(4, 30);
    screen.print(F("Score "));
    screen.print(score);
    screen.print(F("  Best "));
    screen.print(best);
    screen.setCursor(4, 48);
    screen.print(F("Press a button"));
    screen.display();
    if (left || right) startGame();
    delay(60);
    return;
  }

  if (left) shipX -= 3;
  if (right) shipX += 3;
  shipX = constrain(shipX, 0, 120);
  screen.fillTriangle(shipX + 4, 54, shipX, 63, shipX + 8, 63, SSD1306_WHITE);

  for (int i = 0; i < ROCKS; i++) {
    rockY[i] += speedNow;
    if (rockY[i] > 64) {  // it missed you
      score++;
      speedNow += 0.04;
      tone(BUZZER, 800 + score * 10, 20);
      newRock(i);
    }
    screen.fillRect(rockX[i], (int)rockY[i], 6, 6, SSD1306_WHITE);
    if (rockY[i] > 50 && rockX[i] + 6 > shipX && rockX[i] < shipX + 8) {  // crash
      tone(BUZZER, 150, 500);
      best = max(best, score);
      playing = false;
      delay(800);
      break;
    }
  }

  screen.setTextSize(1);
  screen.setCursor(0, 0);
  screen.print(score);
  screen.display();
  delay(15);
}
` }; },
  pet: b => { const p = pinsOf(b); if (!p) return { err: "I have this toy for ESP32, ESP32-S3, Uno, Nano and Mega boards. Pick one on the Code page." }; return { title: "Desk pet", libs: ["Adafruit SSD1306"], wires: [["OLED screen", OROWS(p)], ["Touch sensor (TTP223)", [["VCC", "3V3"], ["GND", "GND"], ["OUT", p.touch]]], ["Buzzer", [["Long leg (+)", p.buz], ["Short leg (-)", "GND"]]]], how: "It blinks and looks around. Pat the sensor and it smiles and squeaks. Leave it alone for 30 seconds and it falls asleep. Using a push button? Change HIGH to LOW in the line that says so.", code: `// Desk pet: it blinks, looks around, and loves a pat
${OLED}
const int TOUCH = ${p.touch};
const int BUZZER = ${p.buz};

Adafruit_SSD1306 screen(128, 64, &Wire, -1);
unsigned long lastPat = 0, nextBlink = 0, nextLook = 0, happyUntil = 0;
int look = 0;

// Draws both eyes. open: 0 closed to 30 wide
void eyes(int open, bool smile) {
  screen.clearDisplay();
  for (int x = 24; x <= 74; x += 50) {
    if (smile) {  // happy eyes are arches
      screen.fillCircle(x + 15 + look, 34, 15, SSD1306_WHITE);
      screen.fillCircle(x + 15 + look, 42, 15, SSD1306_BLACK);
    } else {
      screen.fillRoundRect(x + look, 32 - open / 2, 30, max(open, 3), 6, SSD1306_WHITE);
    }
  }
  screen.display();
}

void squeak() {
  for (int f = 700; f < 1800; f += 90) {
    tone(BUZZER, f, 12);
    delay(12);
  }
}

void setup() {
  Serial.begin(115200);
  pinMode(TOUCH, INPUT_PULLUP);
${wireOn(b, p)}${OLED_ON}  lastPat = millis();
}

void loop() {
  unsigned long now = millis();
  bool pat = digitalRead(TOUCH) == HIGH;  // for a push button to GND, change HIGH to LOW

  if (pat) {
    if (now > happyUntil) squeak();
    lastPat = now;
    happyUntil = now + 2000;
  }

  if (now < happyUntil) {
    eyes(30, true);
  } else if (now - lastPat > 30000) {  // nobody is playing: sleep
    eyes(3, false);
  } else {
    if (now > nextLook) {
      look = random(-2, 3) * 5;
      nextLook = now + random(1500, 4000);
    }
    if (now > nextBlink) {
      eyes(3, false);
      delay(110);
      nextBlink = now + random(2000, 5000);
    }
    eyes(30, false);
  }
  delay(40);
}
` }; },
  home: b => { const p = pinsOf(b); if (!p || !espLike(b)) return { err: "The smart home page needs Wi-Fi and a few free pins. Pick an ESP32 on the Code page." }; return { title: "Smart home", libs: ["DHT sensor library"], wires: [["DHT22 sensor", [["VCC", "3V3"], ["DATA", p.dht], ["GND", "GND"]]], ["Movement sensor (PIR)", [["VCC", "5V or VIN"], ["OUT", p.pir], ["GND", "GND"]]], ["Door switch", [["One wire", p.door], ["Other wire", "GND"]]], ["Relay module", [["VCC", "5V or VIN"], ["IN", p.relay], ["GND", "GND"]]]], how: "Put your Wi-Fi name and password in the code. After the upload, press Start listening. It shows an address. Open that on your phone.", code: `// Smart home: one page with the temperature, the door, movement and a lamp switch
#include <WiFi.h>
#include <WebServer.h>
#include <DHT.h>

const char* WIFI_NAME = "your-wifi-name";
const char* WIFI_PASS = "your-wifi-password";
const int DHT_PIN = ${p.dht};
const int PIR = ${p.pir};
const int DOOR = ${p.door};
const int LAMP = ${p.relay};
const bool LAMP_ON = LOW;                    // most relay modules switch on with LOW
const unsigned long LIGHT_TIME = 60000;      // how long the lamp stays on after movement

DHT dht(DHT_PIN, DHT22);  // use DHT11 for the blue sensor
WebServer server(80);
float temperature = NAN, humidity = NAN;
bool lamp = false, automatic = true, movement = false, doorOpen = false;
unsigned long movedAt = 0, readAt = 0;

void setLamp(bool on) {
  lamp = on;
  digitalWrite(LAMP, on ? LAMP_ON : !LAMP_ON);
}

const char PAGE[] PROGMEM = R"HTML(<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>My home</title>
<style>body{font:20px system-ui;margin:0;padding:24px;background:#f2f6fb;color:#15171c;max-width:520px;margin:auto}h1{margin:0 0 16px}.c{background:#fff;border-radius:18px;padding:18px;margin:12px 0;display:flex;justify-content:space-between;align-items:center}b{font-size:28px}button{font:600 20px system-ui;border:0;border-radius:14px;padding:14px 22px;background:#005cc5;color:#fff}</style></head><body>
<h1>My home</h1><div class="c">Temperature<b id="t">-</b></div><div class="c">Humidity<b id="h">-</b></div><div class="c">Door<b id="d">-</b></div><div class="c">Movement<b id="m">-</b></div>
<div class="c">Lamp<button id="l" onclick="go('lamp')">-</button></div><div class="c">Lamp follows movement<button id="a" onclick="go('auto')">-</button></div>
<script>const $=i=>document.getElementById(i);async function go(p){show(await(await fetch('/'+p)).json())}function show(s){$('t').textContent=s.t+' C';$('h').textContent=s.h+' %';$('d').textContent=s.door?'Open':'Closed';$('m').textContent=s.move?'Yes':'No';$('l').textContent=s.lamp?'Turn off':'Turn on';$('a').textContent=s.auto?'On':'Off'}go('state');setInterval(()=>go('state'),2000)</script></body></html>)HTML";

void sendState() {
  String s = "{\\"t\\":\\"" + (isnan(temperature) ? String("-") : String(temperature, 1)) + "\\",\\"h\\":\\"" + (isnan(humidity) ? String("-") : String(humidity, 0)) + "\\"";
  s += ",\\"door\\":" + String(doorOpen ? "true" : "false") + ",\\"move\\":" + String(movement ? "true" : "false");
  s += ",\\"lamp\\":" + String(lamp ? "true" : "false") + ",\\"auto\\":" + String(automatic ? "true" : "false") + "}";
  server.send(200, "application/json", s);
}

void setup() {
  Serial.begin(115200);
  pinMode(PIR, INPUT);
  pinMode(DOOR, INPUT_PULLUP);
  pinMode(LAMP, OUTPUT);
  setLamp(false);
  dht.begin();
  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_NAME, WIFI_PASS);
  Serial.print("Joining Wi-Fi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.print("\\nOpen this on your phone: http://");
  Serial.println(WiFi.localIP());
  server.on("/", []() { server.send_P(200, "text/html", PAGE); });
  server.on("/state", sendState);
  server.on("/lamp", []() { automatic = false; setLamp(!lamp); sendState(); });
  server.on("/auto", []() { automatic = !automatic; sendState(); });
  server.begin();
}

void loop() {
  server.handleClient();
  doorOpen = digitalRead(DOOR) == HIGH;  // the magnet holds it LOW while the door is closed
  movement = digitalRead(PIR) == HIGH;
  if (movement) movedAt = millis();
  if (automatic) {
    bool want = movedAt && millis() - movedAt < LIGHT_TIME;
    if (want != lamp) setLamp(want);
  }
  if (millis() - readAt > 2500) {
    readAt = millis();
    temperature = dht.readTemperature();
    humidity = dht.readHumidity();
  }
  delay(5);
}
` }; },
  espnow: b => { if (!espLike(b)) return { err: "This uses ESP-NOW, which needs an ESP32 on both sides. Pick an ESP32 on the Code page." }; return { title: "Walkie-talkie messages", libs: [], wires: [["Buzzer", [["Long leg (+)", 25], ["Short leg (-)", "GND"]]]], how: "Put the same program on both boards. Press BOOT on one board and the other one beeps. Text you type in Board messages goes over too.", code: `// Two ESP32 boards talk to each other without a router. Put this on both.
#include <WiFi.h>
#include <esp_now.h>

const int BUTTON = 0;   // the BOOT button
const int BUZZER = ${famOf(b) === "esp32" ? 25 : 4};
uint8_t everyone[] = {0xFF, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF};  // send to all boards nearby
volatile bool beep = false;

#if ESP_ARDUINO_VERSION_MAJOR >= 3
void onMessage(const esp_now_recv_info_t* from, const uint8_t* data, int length) {
#else
void onMessage(const uint8_t* from, const uint8_t* data, int length) {
#endif
  Serial.print("They say: ");
  Serial.write(data, length);
  Serial.println();
  beep = true;
}

void sendText(const String& text) {
  esp_now_send(everyone, (const uint8_t*)text.c_str(), min((int)text.length(), 240));
}

void setup() {
  Serial.begin(115200);
  pinMode(BUTTON, INPUT_PULLUP);
  WiFi.mode(WIFI_STA);
  if (esp_now_init() != ESP_OK) {
    Serial.println("ESP-NOW did not start");
    return;
  }
  esp_now_register_recv_cb(onMessage);
  esp_now_peer_info_t peer = {};
  memcpy(peer.peer_addr, everyone, 6);
  esp_now_add_peer(&peer);
  Serial.println("Ready. Press BOOT, or type a message.");
}

void loop() {
  if (digitalRead(BUTTON) == LOW) {
    sendText("Beep!");
    delay(200);
  }
  if (Serial.available()) {
    String text = Serial.readStringUntil('\\n');
    text.trim();
    if (text.length()) sendText(text);
  }
  if (beep) {
    beep = false;
    tone(BUZZER, 1500, 150);
  }
}
` }; },
  radar: b => { const p = pinsOf(b); if (!p) return { err: "I have this for ESP32, ESP32-S3, Uno, Nano and Mega boards. Pick one on the Code page." }; return { title: "Radar", libs: [espLike(b) ? "ESP32Servo" : "Servo"], wires: [["Servo motor", [["Red", "5V"], ["Brown or black", "GND"], ["Orange or yellow", p.servo]]], ["Distance sensor (HC-SR04)", [["VCC", "5V"], ["TRIG", p.trig], ["ECHO", String(p.echo) + (espLike(b) ? ", through two resistors" : "")], ["GND", "GND"]]]], how: "The servo turns while the sensor measures. Open Live graph on the Tools page to see the angle and the distance.", code: `// Radar: turns a distance sensor and sends the angle and the distance
#include <${espLike(b) ? "ESP32Servo" : "Servo"}.h>

const int SERVO_PIN = ${p.servo};
const int TRIG = ${p.trig};
const int ECHO = ${p.echo};
Servo servo;

float readDistance() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long echo = pulseIn(ECHO, HIGH, 20000);
  return echo ? echo / 58.0 : 300;  // no echo means nothing is near
}

void look(int angle) {
  servo.write(angle);
  delay(40);
  Serial.print("angle:");
  Serial.print(angle);
  Serial.print(",distance:");
  Serial.println(readDistance());
}

void setup() {
  Serial.begin(115200);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  servo.attach(SERVO_PIN);
}

void loop() {
  for (int a = 15; a <= 165; a += 3) look(a);
  for (int a = 165; a >= 15; a -= 3) look(a);
}
` }; },
  gps: b => { const p = pinsOf(b); if (!p) return { err: NEEDESP(b) }; const e = espLike(b); return { title: "GPS place finder", libs: ["TinyGPSPlus"], wires: [["GPS module (NEO-6M)", [["VCC", "3V3 or 5V, as printed on it"], ["GND", "GND"], ["TX", p.rx], ["RX", p.tx]]]], how: "Put the antenna near a window or outside. The first time can take several minutes. Then it sends a map link.", code: `// Shows where you are, with a map link
#include <TinyGPSPlus.h>
${e ? "" : "#include <SoftwareSerial.h>\n"}
const int GPS_RX = ${p.rx};  // joins TX on the GPS module
const int GPS_TX = ${p.tx};  // joins RX on the GPS module
${e ? "HardwareSerial gpsPort(1);" : "SoftwareSerial gpsPort(GPS_RX, GPS_TX);"}
TinyGPSPlus gps;
unsigned long told = 0;

void setup() {
  Serial.begin(115200);
  gpsPort.begin(9600${e ? ", SERIAL_8N1, GPS_RX, GPS_TX" : ""});
  Serial.println(F("Looking for satellites..."));
}

void loop() {
  while (gpsPort.available()) gps.encode(gpsPort.read());
  if (millis() - told < 3000) return;
  told = millis();
  if (gps.charsProcessed() < 10) {
    Serial.println(F("Nothing from the GPS module. Check its power, and swap TX and RX."));
  } else if (!gps.location.isValid()) {
    Serial.print(F("Still looking. Satellites: "));
    Serial.println(gps.satellites.value());
  } else {
    Serial.print(F("https://maps.google.com/?q="));
    Serial.print(gps.location.lat(), 6);
    Serial.print(",");
    Serial.println(gps.location.lng(), 6);
  }
}
` }; },
  piano: b => { const p = pinsOf(b); if (!p) return { err: "I have this for ESP32, ESP32-S3, Uno, Nano and Mega boards. Pick one on the Code page." }; const buz = p.five.includes(p.buz) ? 9 : p.buz; return { title: "Little piano", libs: [], wires: [["Five buttons, one leg each", [["Keys 1 to 5", p.five.join(", ")], ["All other legs", "GND"]]], ["Buzzer (passive)", [["Long leg (+)", buz], ["Short leg (-)", "GND"]]]], how: "Each button plays its own note. Change the numbers in NOTES to make another scale.", code: `// Little piano: five buttons, five notes
const int KEYS[] = {${p.five.join(", ")}};
const int NOTES[] = {262, 294, 330, 392, 440};  // C, D, E, G, A
const int COUNT = 5;
const int BUZZER = ${buz};

void setup() {
  for (int i = 0; i < COUNT; i++) pinMode(KEYS[i], INPUT_PULLUP);
  pinMode(BUZZER, OUTPUT);
}

void loop() {
  static int playing = -1;
  int now = -1;
  for (int i = 0; i < COUNT; i++)
    if (digitalRead(KEYS[i]) == LOW) now = i;
  if (now != playing) {
    if (now < 0) noTone(BUZZER);
    else tone(BUZZER, NOTES[now]);
    playing = now;
  }
  delay(5);
}
` }; },
  door: b => { const p = pinsOf(b); if (!p) return { err: "I have this for ESP32, ESP32-S3, Uno, Nano and Mega boards. Pick one on the Code page." }; return { title: "Door alarm", libs: [], wires: [["Magnetic door switch", [["One wire", p.door], ["Other wire", "GND"]]], ["Buzzer", [["Long leg (+)", p.buz === p.door ? p.relay : p.buz], ["Short leg (-)", "GND"]]]], how: "Fix the magnet to the door and the switch to the frame. It beeps three times when the door opens.", code: `// Beeps when the door opens
const int DOOR = ${p.door};
const int BUZZER = ${p.buz};
bool wasOpen = false;

void setup() {
  Serial.begin(115200);
  pinMode(DOOR, INPUT_PULLUP);
  pinMode(BUZZER, OUTPUT);
}

void loop() {
  bool open = digitalRead(DOOR) == HIGH;  // the magnet holds it LOW while the door is closed
  if (open && !wasOpen) {
    Serial.println("The door opened");
    for (int i = 0; i < 3; i++) {
      tone(BUZZER, 1500);
      delay(150);
      noTone(BUZZER);
      delay(100);
    }
  }
  if (!open && wasOpen) Serial.println("The door closed");
  wasOpen = open;
  delay(50);  // ignores the bounce of the switch
}
` }; },
  arm4: b => { const e = espLike(b), f = famOf(b); if (!["uno", "mega", "esp32"].includes(f)) return { err: "I have this for Uno, Nano, Mega and ESP32 boards. Pick one on the Code page." }; const S = f === "esp32" ? [25, 26, 27, 33] : [3, 5, 6, 9], K = f === "esp32" ? [34, 35, 32, 39] : ["A0", "A1", "A2", "A3"]; return { title: "Robot arm with 4 knobs", libs: [e ? "ESP32Servo" : "Servo"], wires: [["Servo motors", [["Orange wires, joints 1 to 4", S.join(", ")], ["Red wires", "the 5 V supply for the servos"], ["Brown wires", "GND, shared with the board"]]], ["Knobs (potentiometers)", [["Middle legs, 1 to 4", K.join(", ")], ["Outer legs", (e ? "3V3" : "5V") + " and GND"]]]], how: "Each knob moves one joint. If a joint turns the wrong way, swap the two outer legs of its knob.", code: `// Robot arm: one knob for each joint
#include <${e ? "ESP32Servo" : "Servo"}.h>

const int JOINTS = 4;
const int SERVO_PINS[JOINTS] = {${S.join(", ")}};
const int KNOB_PINS[JOINTS] = {${K.join(", ")}};
const int KNOB_MAX = ${e ? 4095 : 1023};
Servo servos[JOINTS];
float angle[JOINTS] = {90, 90, 90, 90};

void setup() {
  Serial.begin(115200);
  for (int i = 0; i < JOINTS; i++) servos[i].attach(SERVO_PINS[i]);
}

void loop() {
  for (int i = 0; i < JOINTS; i++) {
    float want = analogRead(KNOB_PINS[i]) * 180.0 / KNOB_MAX;
    angle[i] += (want - angle[i]) * 0.1;  // moves softly, so the arm doesn't shake
    servos[i].write((int)angle[i]);
  }
  delay(15);
}
` }; },
  stepper: b => { const p = pinsOf(b); if (!p) return { err: "I have this for ESP32, ESP32-S3, Uno, Nano and Mega boards. Pick one on the Code page." }; const [st, di] = p.five.slice(1); return { title: "Stepper motor test", libs: [], wires: [["Driver (A4988 or DRV8825)", [["STEP", st], ["DIR", di], ["VDD", espLike(b) ? "3V3" : "5V"], ["GND, both", "GND"], ["VMOT", "12 V supply +"], ["RESET and SLEEP", "join them together"], ["1A, 1B, 2A, 2B", "the motor's two coils"]]]], how: "The motor makes one full turn, waits, and turns back. Set the driver's current screw first, or the motor gets hot.", code: `// Turns a stepper motor one full turn each way
const int STEP_PIN = ${st};
const int DIR_PIN = ${di};
const int STEPS = 200;       // most motors need 200 steps for one turn
const int STEP_TIME = 1200;  // microseconds, smaller is faster

void turn(bool forward) {
  digitalWrite(DIR_PIN, forward ? HIGH : LOW);
  for (int i = 0; i < STEPS; i++) {
    digitalWrite(STEP_PIN, HIGH);
    delayMicroseconds(STEP_TIME);
    digitalWrite(STEP_PIN, LOW);
    delayMicroseconds(STEP_TIME);
  }
}

void setup() {
  pinMode(STEP_PIN, OUTPUT);
  pinMode(DIR_PIN, OUTPUT);
}

void loop() {
  turn(true);
  delay(1000);
  turn(false);
  delay(1000);
}
` }; },
  names: b => { const i = bus(b), p = pinsOf(b); if (!p || !i || i[2] == null) return { err: "I have this for ESP32, ESP32-S3, Uno, Nano and Mega boards. Pick one on the Code page." }; const rst = famOf(b) === "esp32" ? 27 : famOf(b) === "s3" ? 4 : 8; return { title: "Who is here", libs: ["MFRC522", "Adafruit SSD1306"], wires: [["Card reader (RFID RC522)", [["3.3V", "3V3, never 5V"], ["GND", "GND"], ["RST", rst], ["SDA (SS)", i[5]], ["MOSI", i[2]], ["MISO", i[3]], ["SCK", i[4]]]], ["OLED screen", OROWS(p)]], how: "Tap a card. A new card shows its number on the screen. Copy the numbers into PEOPLE with the names, and upload again.", code: `// Shows who tapped a card
#include <SPI.h>
#include <MFRC522.h>
${OLED}
const int SS_PIN = ${i[5]};
const int RST_PIN = ${rst};

struct Person {
  const char* card;
  const char* name;
};
// Put your card numbers and names here
const Person PEOPLE[] = {
  {"aa bb cc dd", "Asha"},
  {"11 22 33 44", "Ravi"},
};

MFRC522 reader(SS_PIN, RST_PIN);
Adafruit_SSD1306 screen(128, 64, &Wire, -1);

void show(const String& top, const String& big) {
  screen.clearDisplay();
  screen.setTextSize(1);
  screen.setCursor(0, 0);
  screen.print(top);
  screen.setTextSize(big.length() > 10 ? 1 : 2);
  screen.setCursor(0, 26);
  screen.print(big);
  screen.display();
}

void setup() {
  Serial.begin(115200);
  SPI.begin();
${wireOn(b, p)}${OLED_ON}  reader.PCD_Init();
  show("Welcome", "Tap a card");
}

void loop() {
  if (!reader.PICC_IsNewCardPresent() || !reader.PICC_ReadCardSerial()) return;
  String id = "";
  for (byte i = 0; i < reader.uid.size; i++) {
    if (i) id += " ";
    if (reader.uid.uidByte[i] < 16) id += "0";
    id += String(reader.uid.uidByte[i], HEX);
  }
  String name = "";
  for (const Person& p : PEOPLE)
    if (id == p.card) name = p.name;
  Serial.println(name.length() ? name + " is here" : "New card: " + id);
  show(name.length() ? "Hello!" : "New card", name.length() ? name : id);
  reader.PICC_HaltA();
  delay(1500);
}
` }; },
  calc: b => { const p = pinsOf(b); if (!p) return { err: NEEDESP(b) }; return { title: "Calculator", libs: ["Keypad", "Adafruit SSD1306"], wires: [["4x4 keypad", KEYROWS(p)], ["OLED screen", OROWS(p)]], how: "A is plus, B is minus, C is times and D is divide. Press # for the answer and * to clear.", code: `// Calculator: A + , B - , C x , D / , # = , * clears
${OLED}${KEYS(p)}
Adafruit_SSD1306 screen(128, 64, &Wire, -1);
String typed = "";
double first = 0;
char todo = 0;

void showLine(const String& big) {
  screen.clearDisplay();
  screen.setTextSize(1);
  screen.setCursor(0, 0);
  if (todo) {
    screen.print(first);
    screen.print(' ');
    screen.print(todo);
  }
  screen.setTextSize(2);
  screen.setCursor(0, 28);
  screen.print(big.length() ? big : String("0"));
  screen.display();
}

double answer() {
  double second = typed.toDouble();
  if (todo == '+') return first + second;
  if (todo == '-') return first - second;
  if (todo == 'x') return first * second;
  if (todo == '/') return second == 0 ? NAN : first / second;
  return second;
}

void setup() {
  Serial.begin(115200);
${wireOn(b, p)}${OLED_ON}  showLine("");
}

void loop() {
  char key = keys.getKey();
  if (!key) return;
  if (key >= '0' && key <= '9') {
    if (typed.length() < 9) typed += key;
  } else if (key == '*') {
    typed = "";
    first = 0;
    todo = 0;
  } else if (key == '#') {
    double a = answer();
    todo = 0;
    first = a;
    typed = isnan(a) ? String("Error") : String(a);
    showLine(typed);
    typed = "";
    return;
  } else {
    if (typed.length()) first = answer();
    todo = key == 'A' ? '+' : key == 'B' ? '-' : key == 'C' ? 'x' : '/';
    typed = "";
  }
  showLine(typed);
}
` }; }
};
if (typeof module !== "undefined") module.exports = { BUILDS, buildIn, SKETCH };
