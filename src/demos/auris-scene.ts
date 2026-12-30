// The scene on auris.knoxpo.com: from no project to a device that answers a button.
// The files and the output are those of the emulated Auris command.

export const steps = [
  ['Create', 'Create a project', 'auris new asks how much flash it may take, and which board you have.'],
  ['Drivers', 'Add two drivers', 'A button and a lamp, in the board file. Each gets a name and a pin.'],
  ['Code', 'Write the program', 'It uses board.start and board.lamp, and never names a pin.'],
  ['Build', 'Build and check', 'The build measures every part, and names the drivers that went in.'],
  ['Flash', 'Write it to the board', 'It says what it writes, and what it leaves alone.'],
  ['Monitor', 'Watch it run', 'Each press of the button arrives as an event, and lights the lamp.'],
] as const;

const boardStart = `schema = 1

[board]
name = "ESP32 DevKit V1"
target = "esp32-wroom-32"
usb_serial = "CP2102"`;

const boardFile = `${boardStart}

[devices.start]
driver = "auris-gpio-button"
bind = { input = 32 }
active_low = true
pull = "up"

[devices.lamp]
driver = "auris-gpio-led"
bind = { output = 23 }`;

const program = `#![no_std]
#![no_main]

use auris::{ThreadCx, println, wiring::Button};

auris::board!();

#[auris::main(priority = 5, stack = 4096)]
fn watch(cx: ThreadCx) -> ! {
    let mut board = board::Board::take().expect("only one thread takes the board");
    println!("ready");
    loop {
        if let Some(event) = board.start.poll(&cx) {
            println!("start: {event:?}");
            board.lamp.set(board.start.is_pressed());
        }
        cx.sleep(Button::POLL);
    }
}`;

export type Frame = {
  step:number; wait:number; lines:readonly string[]; typed?:string;
  /** An open file, up to the line being written. */
  file?:{name:string; text:string};
  board:'empty'|'resets'|'runs'; wired:boolean; pressed:boolean;
};

function play() {
  const frames:Frame[] = [];
  let now:Frame = {step:0, wait:0, lines:[], board:'empty', wired:false, pressed:false};
  const show = (wait:number, change:Partial<Frame> = {}) => frames.push(now = {...now, ...change, wait});
  const print = (line:string, wait = 500) => show(wait, {lines:[...now.lines, line]});
  const run = (command:string, output:readonly string[]) => {
    for (let i = 0; i <= command.length; i++) show(i === command.length ? 450 : 45, {typed:command.slice(0, i)});
    now = {...now, typed:undefined};
    print('$ ' + command, 250);
    for (const line of output) print(line, 650);
  };
  const write = (name:string, text:string, from:number, pace:number) => {
    const lines = text.split('\n');
    for (let i = from; i <= lines.length; i++) show(pace, {file:{name, text:lines.slice(0, i).join('\n')}});
  };
  // Holds the finished step, then clears the screen for the next one.
  const next = (step:number) => {
    show(1800);
    now = {...now, step, lines:[], file:undefined};
  };

  run('auris new device', [
    '◇  How much flash may it take?\n│  micro',
    '◇  Which board do you have?\n│  esp32-devkit-v1',
    'Created device\n  profile  micro\n  target   esp32-wroom-32\n  board    boards/esp32-devkit-v1.toml',
  ]);
  next(1);
  write('boards/esp32-devkit-v1.toml', boardFile, boardStart.split('\n').length, 260);
  show(900, {wired:true});
  next(2);
  write('src/main.rs', program, 1, 200);
  next(3);
  run('auris build', [
    'Step 1 of 3  the program', 'Step 2 of 3  the bootloader', 'Step 3 of 3  checks and flash.bin',
    'Built device 0.1.0\n  program     41 of 704 KiB\n  bootloader  31 of 48 KiB',
    'Drivers in the board file\n  auris-gpio-button: for start\n  auris-gpio-led: for lamp',
  ]);
  next(4);
  run('auris flash --no-build', [
    'Writing 1 of 2: program and its record, slot A',
    'Writing 2 of 2: bootloader and empty slot choice',
    'Wrote device 0.1.0 and restarted the board',
  ]);
  show(700, {board:'resets'});
  show(900, {board:'runs'});
  next(5);
  run('auris monitor', ['Auris bootloader 0.1.0-preview.1, number 1', 'ready']);
  for (let i = 0; i < 2; i++) {
    show(450, {pressed:true, lines:[...now.lines, 'start: Pressed']});
    show(900, {pressed:false, lines:[...now.lines, 'start: Released']});
  }
  show(1000, {pressed:true, lines:[...now.lines, 'start: Pressed']});
  show(900, {lines:[...now.lines, 'start: LongPressed']});
  show(3200, {pressed:false, lines:[...now.lines, 'start: Released']});
  return frames;
}

export const frames = play();
/** A step as it looks when finished. */
export const finished = (step:number) => frames.findLastIndex(frame => frame.step === step);
