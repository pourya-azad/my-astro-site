---
title: 'Quantum Computer Architectures: Why Not Every Quantum Computer Can Run Shor’s Algorithm?'
description: 'A practical guide to quantum-computing models, physical qubit platforms, and the hardware capabilities required to execute Shor’s algorithm.'
pubDate: 'December 21 2026'
heroImage: '/images/quantum-architectures/model-vs-platform.svg'
tags: ['Quantum-Computing', 'Quantum-Hardware', 'Shors-Algorithm']
category: 'Guides'
---

A machine can contain qubits and still be unable to execute a general quantum circuit. That sounds surprising at first: if two devices are both called *quantum computers*, why should an algorithm work on one and not the other?

The reason is that **quantum computers are not all built around the same computational model**. Some are designed to execute programmable sequences of quantum gates. Others are designed to evolve a system toward a low-energy state, or to simulate a particular quantum system directly. These are different computational interfaces, even though they all rely on quantum physics.

This distinction matters for Shor’s algorithm. Shor’s algorithm is normally formulated in the quantum circuit model, so a device must support the operations needed to implement that circuit—or an equivalent universal model of quantum computation. Merely having qubits is not enough.

## The first distinction: computational model vs. physical platform

The phrase *quantum-computer architecture* is often used for two different questions:

1. **How is a computation performed?** This is the computational model: gates, adiabatic evolution, or analog Hamiltonian dynamics.
2. **What physical system stores the qubits?** This is the hardware platform: superconducting circuits, trapped ions, neutral atoms, photons, semiconductor spins, and others.

These are related, but they are not the same classification. A trapped-ion processor and a superconducting processor can both implement the gate model. Conversely, a superconducting circuit can be used in a gate-based processor or in a quantum annealer. The physical object used as a qubit does not, by itself, tell us which algorithms the complete machine can execute.

![A conceptual map separating computational models from physical qubit platforms. The two classifications are related, but they are not interchangeable.](/images/quantum-architectures/model-vs-platform.svg)

A useful mental model is to think of the computational model as the machine’s *instruction set*, while the physical platform is the technology used to build its processor. Two processors can use different materials but expose similar instructions. Two machines can also contain similar qubits while exposing very different instructions.

## Three broad computational models

### Gate-based or circuit-model quantum computing

In the gate-based model, a computation is represented as a sequence of quantum operations applied to qubit registers. Single-qubit gates rotate individual qubits, while entangling gates—such as CNOT or CZ—create correlations between qubits. Measurements convert the final quantum state into classical data.

A circuit is therefore a structured program:

- prepare the input state;
- apply a sequence of single- and multi-qubit gates;
- measure selected qubits;
- process the measurement results classically.

A processor is *universal* in this model if its available operations can approximate any allowed quantum circuit to the required accuracy. In practice, a finite universal gate set is sufficient; a common example is a suitable set of single-qubit rotations together with an entangling two-qubit gate.

This is the model in which Shor’s algorithm is usually expressed. Its quantum part requires controlled operations, modular arithmetic, and an inverse quantum Fourier transform. A gate-based processor can compile those operations into its native gate set, subject to the processor’s connectivity and error constraints.

### Quantum annealing

Quantum annealing approaches a problem from a different direction. Instead of asking the processor to execute an arbitrary gate sequence, the user encodes an optimization problem into an energy function—often an Ising model or a quadratic unconstrained binary optimization (QUBO) model.

A simplified QUBO objective has the form

$$
E(x)=\sum_i a_i x_i+\sum_{i<j}b_{ij}x_ix_j,
\qquad x_i\in\{0,1\}.
$$

The hardware is programmed with the coefficients of this energy function. During an anneal, the system is driven from an initial Hamiltonian toward a problem Hamiltonian. The goal is to measure a low-energy configuration, which corresponds to a good or optimal solution of the encoded optimization problem. This is the native programming style described in D-Wave’s [quantum-annealing documentation](https://docs.dwavequantum.com/en/latest/quantum_research/quantum_annealing_intro.html) and its [Ising and QUBO guide](https://docs.dwavequantum.com/en/latest/quantum_research/qubo_ising.html).

The important limitation is not that annealers are “less quantum.” It is that a standard annealing processor does not expose the general-purpose sequence of controlled gates required by the usual Shor circuit. Its native interface is an optimization Hamiltonian, not an arbitrary quantum circuit.

There is a theoretical subtlety here: **adiabatic quantum computation can be universal** under suitable constructions, and it is theoretically equivalent in computational power to the circuit model. However, that result does not mean that every commercial quantum annealer implements a practical universal adiabatic computer. The standard optimization-focused interface of a quantum annealer should not be confused with a universal gate-model interface. See the review by Albash and Lidar, [*Adiabatic Quantum Computing*](https://doi.org/10.1103/RevModPhys.90.015002).

### Analog quantum simulation

An analog quantum simulator uses a controllable quantum system to reproduce the dynamics of another system. Instead of decomposing the desired evolution into a long list of elementary digital gates, the device engineers interactions that make its own Hamiltonian behave like the target Hamiltonian.

This is particularly useful for studying quantum many-body systems, magnetism, and material models. Neutral-atom arrays, for example, can be arranged and coupled so that their collective dynamics simulate interacting-spin systems.

An analog simulator is not automatically a universal circuit processor. Its programmability depends on which Hamiltonians, interactions, and control signals the hardware can realize. Some platforms support richer digital or digital-analog control; others are deliberately specialized. Therefore, the correct question is not simply “Is it analog?” but “Can this particular device implement the unitary operations required by the algorithm, or an equivalent universal computation?”

## Physical platforms: what are the qubits made of?

Once the computational model is clear, we can compare the physical technologies used to build qubits. The following platforms are among the best-known approaches. Their trade-offs affect gate speed, coherence, connectivity, control complexity, and scalability.

### Superconducting circuits

Superconducting qubits are engineered electrical circuits, commonly based on Josephson junctions. They are fabricated on chips and controlled using microwave signals. The processor must be cooled to extremely low temperatures so that the relevant quantum states remain sufficiently isolated from the environment.

![A colorized micrograph of a superconducting circuit containing a qubit, a quantum bus, and a tunable switch. Credit: M. S. Allman / NIST.](https://www.nist.gov/sites/default/files/styles/960_x_960_limit/public/images/2017/01/31/physics_quantum_computing_dimmer_switch.jpg.webp?itok=c7p2UhDE)

**Why researchers use them:** gate operations can be very fast, and the technology benefits from mature microwave engineering and semiconductor-style fabrication.

**Main engineering challenges:** coherence is relatively short compared with some atomic platforms; calibration, crosstalk, wiring, cryogenic infrastructure, and error correction become increasingly demanding as systems grow.

### Trapped ions

A trapped-ion processor stores qubits in internal energy levels of electrically charged atoms. Electromagnetic fields confine the ions in a vacuum, while laser or microwave fields manipulate their quantum states. Interactions mediated by the ions’ shared motion can produce entangling gates.

![A gold-on-alumina ion trap used in trapped-ion quantum computing. Credit: Blakestad / NIST.](https://www.nist.gov/sites/default/files/styles/960_x_960_limit/public/images/2018/03/26/15pml031_ion-trap_composite_hr_bottom_only.jpg.webp?itok=-EBp9KcW)

**Why researchers use them:** trapped ions can have long coherence times and highly accurate state preparation and measurement. Depending on the architecture, interactions can connect ions that are not direct physical neighbors.

**Main engineering challenges:** gate operations are often slower than in superconducting systems, and scaling requires careful control of many ions, motional modes, lasers, and optical components.

### Neutral atoms

Neutral-atom processors use uncharged atoms held in optical traps, often arranged into programmable arrays with optical tweezers. Exciting atoms to high-lying Rydberg states creates strong, controllable interactions that can be used to implement entangling operations.

Neutral-atom systems are especially interesting because large arrays can be rearranged and reconfigured. Importantly, they are not limited to analog simulation: programmable gate-model neutral-atom processors have demonstrated entanglement and quantum algorithms. For example, Graham and colleagues reported a neutral-atom gate-model processor that demonstrated GHZ-state preparation, quantum phase estimation, and QAOA in [Nature (2022)](https://www.nature.com/articles/s41586-022-04603-6).

**Main engineering challenges:** gate fidelity, atom loss, uniform control, rearrangement overhead, and reliable operation across large arrays remain important research problems.

### Photonic quantum computing

Photonic processors encode quantum information in properties of light, such as polarization, path, time-bin, or photon-number states. Optical components route and interfere photons, while detectors measure the output.

Photons are attractive for communication because they can travel through optical systems with relatively low interaction with the environment. But that same property makes deterministic photon–photon interactions difficult. Many photonic architectures therefore rely on measurement-induced operations, special resource states, feed-forward, or measurement-based quantum computing.

A photonic device can be designed for universal quantum computation, but not every photonic quantum device is universal. For example, a device optimized for a specific sampling task should not automatically be treated as a general-purpose gate-model processor.

### Semiconductor spin qubits

Spin-qubit architectures encode quantum information in the spin states of electrons or nuclei. In a common design, electrons are confined in semiconductor quantum dots and controlled using electrical or magnetic signals.

**Why researchers use them:** semiconductor fabrication offers a possible route to dense integration and compatibility with parts of the existing chip-manufacturing ecosystem.

**Main engineering challenges:** precise control of individual spins, variability in materials and devices, interactions between neighboring dots, and maintaining coherence are difficult. IBM Research provides an overview of quantum-dot spin-qubit architectures in its [spin-qubit explainer](https://research.ibm.com/blog/spin-qubits-explained).

### Topological / Majorana qubits

Topological quantum computing aims to encode information in collective, non-local degrees of freedom so that certain local disturbances have less effect on the stored state. Majorana zero modes in hybrid semiconductor–superconductor devices are one research route toward this idea.

The field has made a notable step beyond purely theoretical proposals. On November 25, 2026, researchers at QuTech reported coherent control of a qubit encoded in the fermion-parity states of four Majorana modes hosted by two minimal Kitaev chains. The important qualification is that these short-chain modes are described as *poor man's Majoranas* and **do not yet provide topological protection**. The reported coherent oscillations decay within tens of nanoseconds, and the work lays groundwork for further operations and tests of protection in longer chains. It is evidence of coherent control of a Majorana-encoded qubit—not yet a demonstration of a scalable, fault-tolerant topological quantum processor. See the [QuTech research summary](https://qutech.nl/2026/11/25/qutech-demonstrates-a-qubit-based-on-majorana-quasiparticles/) and the [Nature paper](https://doi.org/10.1038/s41586-026-11309-6).

## What does Shor’s algorithm actually need?

Shor’s algorithm factors an integer $N$ by reducing the problem to **order finding**. Choose an integer $a$ that is coprime to $N$, so that

$$
\gcd(a,N)=1.
$$

The order $r$ is the smallest positive integer satisfying

$$
a^r\equiv 1\pmod N.
$$

The quantum subroutine estimates information about this period. A central operation is modular multiplication, represented by the unitary transformation

$$
U_a\lvert y\rangle=\lvert ay\bmod N\rangle.
$$

The algorithm uses controlled powers of this operation, such as $U_a^{2^0},U_a^{2^1},U_a^{2^2},\ldots$, to encode phase information in a control register. Quantum phase estimation then applies the inverse quantum Fourier transform (QFT) to that register, after which measurement produces a value from which the order can be inferred using classical post-processing.

![High-level workflow of the order-finding part of Shor’s algorithm and its classical post-processing.](/images/quantum-architectures/shor-workflow.svg)

The quantum circuit is only part of the complete algorithm. Once a suitable even order $r$ has been found, the classical computer checks values such as

$$
\gcd\left(a^{r/2}-1,N\right)
\quad\text{and}\quad
\gcd\left(a^{r/2}+1,N\right)
$$

to obtain non-trivial factors, provided the usual conditions are satisfied. If the order is unsuitable, the classical procedure chooses another value of $a$ and tries again.

This is why the hardware requirements are more demanding than “the machine has qubits.” A practical implementation needs:

1. **A programmable universal model.** The processor must implement a universal gate set, or another model known to implement the same computation efficiently.
2. **Entangling operations.** It must support accurate multi-qubit interactions. Controlled modular multiplication cannot be built from isolated single-qubit rotations alone.
3. **A usable connectivity graph.** The logical circuit must be mapped onto the processor’s physical qubit connections. Limited connectivity can add SWAP gates and increase circuit depth.
4. **Enough coherent resources.** The qubits must preserve quantum information through a circuit containing many operations.
5. **Error correction for large instances.** A useful large-scale implementation needs reliable logical qubits and fault-tolerant operations. A high physical-qubit count by itself does not establish that a processor can execute a deep algorithm reliably.

For more detail, IBM’s [Shor’s algorithm tutorial](https://quantum.cloud.ibm.com/docs/en/tutorials/shors-algorithm) walks through order finding, quantum phase estimation, controlled modular multiplication, and classical post-processing.

## So, which quantum computers can run Shor?

The answer depends on the computational model and the capabilities of the complete processor—not just on the material from which its qubits are made.

| System | Can it run the standard Shor circuit? | Why |
| --- | --- | --- |
| Gate-based superconducting processor | **Yes, in principle** | It can implement universal single- and multi-qubit gate circuits. Practical scale and error rates remain limiting factors. |
| Gate-based trapped-ion processor | **Yes, in principle** | It can implement universal quantum gates and controlled operations. Gate speed and scaling are engineering challenges. |
| Gate-based neutral-atom processor | **Yes, in principle** | Rydberg interactions can implement entangling gates; programmable gate-model systems have been demonstrated. |
| Universal photonic processor | **Yes, in principle** | A universal photonic architecture can realize the required computation, but its resource-state, measurement, and feed-forward overheads matter. |
| Gate-based semiconductor spin processor | **Yes, in principle** | Spin qubits can support universal gate operations when suitable single- and two-qubit controls are available. |
| Standard quantum annealer | **Not directly** | Its native interface is an optimization Hamiltonian, not a general sequence of controlled quantum gates. |
| Specialized analog quantum simulator | **Not automatically** | It may expose only a restricted set of Hamiltonians and controls. Compatibility depends on whether it can reproduce the required computation. |
| Topological-qubit architecture | **In principle, if universal logical gates are realized** | Topological encoding is a physical approach, not a separate algorithm model; scalable, reliable implementations remain a research challenge. |

The phrase **“in principle”** is important. It means the physical platform can support a suitable universal architecture. It does not mean that every currently available processor on that platform has enough logical qubits, fidelity, connectivity, or circuit depth to factor a cryptographically relevant number.

## Why factoring 15 is not the same as breaking RSA

Small demonstrations of Shor’s algorithm often use numbers such as $N=15$. These examples are valuable because they let us inspect the circuit and understand how order finding works. They are not evidence that a current device can factor the very large semiprimes used in public-key cryptography.

Small demonstrations can use heavily simplified modular-arithmetic circuits and a small number of qubits. By contrast, cryptographic-scale factoring requires a much larger fault-tolerant computation. The cost depends on the target number, circuit design, error-correction code, physical error rates, connectivity, and hardware architecture. IBM’s tutorial explicitly presents its small-number implementation as a learning example rather than a scalable RSA attack.

This distinction also explains why “number of qubits” is an incomplete benchmark. A processor with many noisy physical qubits may be less useful for Shor than a smaller processor with better logical-qubit performance and reliable entangling gates.

## Conclusion

Not every device called a quantum computer can run Shor’s algorithm directly. Shor is normally formulated for the universal gate-based model, because its quantum subroutine relies on controlled modular arithmetic and quantum phase estimation.

Several physical platforms—including superconducting circuits, trapped ions, neutral atoms, photons, and semiconductor spins—can, in principle, implement universal quantum computation. The decisive factor is whether the complete architecture supports the required operations with sufficient accuracy and scale. Standard quantum annealers and specialized analog simulators expose different computational interfaces, so they cannot simply be treated as interchangeable with a gate-based quantum processor.

The key question is therefore not **“What kind of qubit does this computer use?”** but **“What computational model does this machine implement, and can it realize the circuit that the algorithm requires?”**

## References and further reading

1. IBM Quantum, [Shor’s algorithm](https://quantum.cloud.ibm.com/docs/en/tutorials/shors-algorithm).
2. National Institute of Standards and Technology (NIST), [Quantum Computing Explained](https://www.nist.gov/quantum-information-science/quantum-computing-explained).
3. D-Wave, [What is Quantum Annealing?](https://docs.dwavequantum.com/en/latest/quantum_research/quantum_annealing_intro.html).
4. D-Wave, [QUBOs and Ising Models](https://docs.dwavequantum.com/en/latest/quantum_research/qubo_ising.html).
5. T. Albash and D. A. Lidar, [Adiabatic Quantum Computing](https://doi.org/10.1103/RevModPhys.90.015002), *Reviews of Modern Physics*, 2018.
6. T. M. Graham et al., [Multi-qubit entanglement and algorithms on a neutral-atom quantum computer](https://doi.org/10.1038/s41586-022-04603-6), *Nature*, 2022.
7. IBM Research, [What is a spin qubit?](https://research.ibm.com/blog/spin-qubits-explained), 2026.
8. QuTech, [QuTech demonstrates a qubit based on Majorana quasiparticles](https://qutech.nl/2026/11/25/qutech-demonstrates-a-qubit-based-on-majorana-quasiparticles/), November 25, 2026.
9. F. Zatelli et al., [Coherent parity oscillations in coupled minimal Kitaev chains](https://doi.org/10.1038/s41586-026-11309-6), *Nature*, 2026.

### Image credits

The superconducting-circuit and ion-trap photographs in this article are from NIST. The superconducting-circuit image is credited to M. S. Allman / NIST; the ion-trap image is credited to Blakestad / NIST. NIST states that, unless material is marked as copyrighted, information on its website may be distributed or copied and requests appropriate image credits. See [NIST’s copyright and disclaimer page](https://www.nist.gov/copyrights-disclaimers).
