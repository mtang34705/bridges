export const questionsData = [
  {
    id: "q1",
    topic: "Bernoulli & Continuity",
    text: "Water (ρ = 1000 kg/m³) flows steadily through a horizontal venturi that narrows from 100 mm to 50 mm diameter. The upstream velocity is 2 m/s. Assuming incompressible, inviscid flow, what is the pressure drop between the inlet and the throat?",
    options: [
      { val: "A", label: "6 kPa" },
      { val: "B", label: "30 kPa" },
      { val: "C", label: "32 kPa" },
      { val: "D", label: "60 kPa" }
    ],
    correctAnswer: "B",
    explanation: "Continuity: V2 = V1 × (D1/D2)² = 2 × 4 = 8 m/s. Bernoulli (horizontal): p1 - p2 = ½ρ(V2² - V1²) = 0.5 × 1000 × (64 - 4) = 30,000 Pa = 30 kPa."
  },
  {
    id: "q2",
    topic: "Darcy-Weisbach Head Loss",
    text: "Review the pipe data below. Using a Darcy friction factor of 0.02 and g = 9.81 m/s², what is the frictional head loss in Pipe B?",
    table: {
      headers: ["Pipe", "Diameter (mm)", "Length (m)", "Mean Velocity (m/s)"],
      rows: [
        ["Pipe A", "80", "40", "1.5"],
        ["Pipe B", "100", "50", "2.0"],
        ["Pipe C", "150", "60", "2.5"]
      ]
    },
    options: [
      { val: "A", label: "0.51 m" },
      { val: "B", label: "4.08 m" },
      { val: "C", label: "2.04 m" },
      { val: "D", label: "20.0 m" }
    ],
    correctAnswer: "C",
    explanation: "h_f = f (L/D) (V²/2g) = 0.02 × (50/0.1) × (2.0² / (2 × 9.81)) = 2.04 m. Note that the Darcy friction factor is four times the Fanning friction factor."
  },
  {
    id: "q3",
    topic: "Reynolds Number & Laminar Pipe Flow",
    text: "Oil (ρ = 900 kg/m³, μ = 0.09 Pa·s) flows at a mean velocity of 1.5 m/s through a 50 mm diameter horizontal pipe. Assuming fully developed flow, what is the pressure drop over a 20 m length?",
    options: [
      { val: "A", label: "8.6 kPa" },
      { val: "B", label: "17.3 kPa" },
      { val: "C", label: "69.1 kPa" },
      { val: "D", label: "34.6 kPa" }
    ],
    correctAnswer: "D",
    explanation: "Re = ρVD/μ = (900 × 1.5 × 0.05) / 0.09 = 750, so the flow is laminar. Hagen-Poiseuille: Δp = 32μVL/D² = (32 × 0.09 × 1.5 × 20) / 0.05² = 34,560 Pa ≈ 34.6 kPa."
  },
  {
    id: "q4",
    topic: "Linear Momentum",
    text: "A horizontal water jet (ρ = 1000 kg/m³) of 50 mm diameter travelling at 20 m/s strikes a stationary, smooth curved vane that turns the flow through 120°. Neglecting friction and gravity, what is the magnitude of the force on the vane in the direction of the incoming jet?",
    options: [
      { val: "A", label: "1178 N" },
      { val: "B", label: "785 N" },
      { val: "C", label: "393 N" },
      { val: "D", label: "680 N" }
    ],
    correctAnswer: "A",
    explanation: "Mass flow rate: ṁ = ρAV = 1000 × (π × 0.05²/4) × 20 = 39.27 kg/s. Momentum in the jet direction: F = ṁV(1 - cos 120°) = 39.27 × 20 × 1.5 = 1178 N."
  },
  {
    id: "q5",
    topic: "Steady Flow Energy Equation & Pump Power",
    text: "A pump delivers 0.05 m³/s of water (ρ = 1000 kg/m³) between two large open reservoirs with a 20 m difference in surface level. Total pipe head losses are 5 m and the pump efficiency is 75%. What shaft power is required? (g = 9.81 m/s²)",
    options: [
      { val: "A", label: "9.20 kW" },
      { val: "B", label: "12.3 kW" },
      { val: "C", label: "16.4 kW" },
      { val: "D", label: "13.1 kW" }
    ],
    correctAnswer: "C",
    explanation: "Pump head: H = 20 + 5 = 25 m. Shaft power: P = ρgQH/η = (1000 × 9.81 × 0.05 × 25) / 0.75 = 16,350 W ≈ 16.4 kW."
  }
];