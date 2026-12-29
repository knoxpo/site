[Auris Micro OS](/research/auris-micro-os/) is Knoxpo’s research project in embedded computing. Its public project records show how we separate the behavior we set out to test, the setup that ran, and the conclusions the results can support.

## Start with the behavior

A kernel test answers a narrower question than a hardware compatibility claim. The Auris project records describe separate checks for the kernel, chip, board, and drivers. Each check has its own setup and expected result. Testing these layers separately helps identify which parts of the system have supporting evidence.

## Record the setup

A useful report names the target, hardware revision, build, and test conditions. An emulator run can confirm behavior in that environment. It cannot establish that the same run passed on a physical board. The Auris project documents the distinction and marks checks that require hardware.

## Read results with their limits

A stress run can pass, fail, or end inconclusively if the host loses its connection to the board. Report that distinction alongside the run. Measurements in the project repository apply to the documented workload and setup.

## Public project records

- [Auris Micro OS project and test instructions](https://github.com/knoxpo/auris-micro-os)
- [Auris benchmark records](https://github.com/knoxpo/auris-micro-os/tree/main/benchmarks)
- [Auris hardware and emulator experiment notes](https://github.com/knoxpo/auris-micro-os/blob/main/proposals/nano-and-lite.md)
