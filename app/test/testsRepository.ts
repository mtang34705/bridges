export interface TestOption {
    val: 'A' | 'B' | 'C' | 'D';
    label: string;
}

export interface TestQuestion {
    id: string;
    topic: string;
    text: string;
    options: TestOption[];
    correctAnswer: 'A' | 'B' | 'C' | 'D';
    explanation: string;
}

export type TestsRepositoryType = Record<string, TestQuestion[]>;

const answerLabels: TestOption['val'][] = ['A', 'B', 'C', 'D'];
const g = 9.81;

const fmt = (value: number): string =>
    value.toLocaleString('en-GB', { maximumSignificantDigits: 3 });

interface Problem {
    text: string;
    unit: string;
    answer: number;
    wrong: number[]; // based on common student errors
    explanation: string;
}

interface Template {
    topic: string;
    // Permitted values for each parameter. The first list sets each test apart.
    choices: number[][];
    build: (values: number[]) => Problem;
}

const templates: Template[] = [
    {
        topic: 'Hydrostatic Pressure',
        choices: [[2, 3, 4, 5, 6, 8, 10, 12, 15, 20], [800, 850, 900, 1000, 1025]],
        build: ([h, rho]) => {
            const p = rho * g * h / 1000;
            return {
                text: `What is the gauge pressure ${h} m below the free surface of a liquid of density ${rho} kg/m³? (g = 9.81 m/s²)`,
                unit: 'kPa',
                answer: p,
                wrong: [p + 101.3, rho * h / 1000, p / 2],
                explanation: `p = ρgh = ${rho} × 9.81 × ${h} = ${fmt(p)} kPa (gauge, so atmospheric pressure is not added).`,
            };
        },
    },
    {
        topic: 'Continuity',
        choices: [[1, 1.2, 1.5, 1.8, 2, 2.2, 2.5, 3, 3.5, 4], [100, 120, 150, 200], [40, 50, 60, 75]],
        build: ([v, d1, d2]) => {
            const r = d1 / d2;
            const v2 = v * r ** 2;
            return {
                text: `Water flows at ${v} m/s in a ${d1} mm diameter pipe that contracts to ${d2} mm. What is the velocity in the smaller section?`,
                unit: 'm/s',
                answer: v2,
                wrong: [v * r, v / r ** 2, v * r ** 3],
                explanation: `A1V1 = A2V2, so V2 = V1(D1/D2)² = ${v} × (${d1}/${d2})² = ${fmt(v2)} m/s.`,
            };
        },
    },
    {
        topic: 'Reynolds Number',
        choices: [[0.5, 0.8, 1, 1.2, 1.5, 1.8, 2, 2.4, 2.5, 3], [20, 25, 40, 50, 80, 100]],
        build: ([v, d]) => {
            const re = 1000 * v * (d / 1000) / 0.001;
            return {
                text: `Water (ρ = 1000 kg/m³, μ = 0.001 Pa·s) flows at ${v} m/s through a ${d} mm diameter pipe. What is the Reynolds number?`,
                unit: '',
                answer: re,
                wrong: [re / 2, re * 1000, re / 1000],
                explanation: `Re = ρVD/μ = (1000 × ${v} × ${d / 1000}) / 0.001 = ${fmt(re)}.`,
            };
        },
    },
    {
        topic: 'Bernoulli Equation',
        choices: [[1, 1.2, 1.4, 1.5, 1.6, 1.8, 2, 2.2, 2.5, 3], [100, 120, 150], [50, 60, 75]],
        build: ([v, d1, d2]) => {
            const r = d1 / d2;
            const v2 = v * r ** 2;
            const dp = 0.5 * 1000 * (v2 ** 2 - v ** 2) / 1000;
            return {
                text: `Water (ρ = 1000 kg/m³) flows through a horizontal venturi narrowing from ${d1} mm to ${d2} mm. The inlet velocity is ${v} m/s. Assuming ideal flow, what is the pressure drop to the throat?`,
                unit: 'kPa',
                answer: dp,
                wrong: [0.5 * ((v * r) ** 2 - v ** 2), 0.5 * v2 ** 2, 2 * dp],
                explanation: `V2 = V1(D1/D2)² = ${fmt(v2)} m/s. Δp = ½ρ(V2² − V1²) = ${fmt(dp)} kPa.`,
            };
        },
    },
    {
        topic: 'Orifice Flow',
        choices: [[1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 8], [20, 25, 30, 40, 50], [0.6, 0.62, 0.65]],
        build: ([h, d, cd]) => {
            const ideal = Math.PI * (d / 1000) ** 2 / 4 * Math.sqrt(2 * g * h) * 1000;
            const q = cd * ideal;
            return {
                text: `A large tank discharges through a ${d} mm diameter sharp-edged orifice under a constant head of ${h} m. With Cd = ${cd}, what is the flow rate? (g = 9.81 m/s²)`,
                unit: 'L/s',
                answer: q,
                wrong: [ideal, q / Math.SQRT2, q * 4],
                explanation: `Q = Cd A √(2gh) = ${cd} × (π × ${d / 1000}²/4) × √(2 × 9.81 × ${h}) = ${fmt(q)} L/s.`,
            };
        },
    },
    {
        topic: 'Darcy-Weisbach Head Loss',
        choices: [[20, 30, 40, 50, 60, 80, 100, 120, 150, 200], [50, 80, 100, 150], [1, 1.5, 2, 2.5, 3], [0.018, 0.02, 0.025, 0.03]],
        build: ([l, d, v, f]) => {
            const hf = f * (l / (d / 1000)) * v ** 2 / (2 * g);
            return {
                text: `A pipe of length ${l} m and diameter ${d} mm carries water at ${v} m/s. With a Darcy friction factor of ${f}, what is the frictional head loss? (g = 9.81 m/s²)`,
                unit: 'm',
                answer: hf,
                wrong: [hf / 4, hf * 2, hf * g],
                explanation: `hf = f(L/D)(V²/2g) = ${f} × (${l}/${d / 1000}) × (${v}²/19.62) = ${fmt(hf)} m.`,
            };
        },
    },
    {
        topic: 'Laminar Pipe Flow',
        choices: [[5, 8, 10, 12, 15, 18, 20, 25, 30, 40], [0.1, 0.15, 0.2, 0.25], [25, 40, 50], [0.5, 0.8, 1, 1.5, 2]],
        build: ([l, mu, d, v]) => {
            const dp = 32 * mu * v * l / (d / 1000) ** 2 / 1000;
            const re = 900 * v * (d / 1000) / mu;
            return {
                text: `Oil (ρ = 900 kg/m³, μ = ${mu} Pa·s) flows at a mean velocity of ${v} m/s through ${l} m of ${d} mm diameter horizontal pipe. What is the pressure drop for fully developed flow?`,
                unit: 'kPa',
                answer: dp,
                wrong: [dp / 4, dp / 2, dp * 2],
                explanation: `Re = ${fmt(re)}, so the flow is laminar. Δp = 32μVL/D² = ${fmt(dp)} kPa.`,
            };
        },
    },
    {
        topic: 'Jet Momentum',
        choices: [[8, 10, 12, 15, 18, 20, 22, 25, 28, 30], [20, 25, 40, 50, 75]],
        build: ([v, d]) => {
            const area = Math.PI * (d / 1000) ** 2 / 4;
            const force = 1000 * area * v ** 2;
            return {
                text: `A water jet (ρ = 1000 kg/m³) of ${d} mm diameter travelling at ${v} m/s strikes a stationary flat plate at right angles. What force does it exert on the plate?`,
                unit: 'N',
                answer: force,
                wrong: [force / 2, force * 2, force * 4],
                explanation: `F = ρAV² = 1000 × (π × ${d / 1000}²/4) × ${v}² = ${fmt(force)} N.`,
            };
        },
    },
    {
        topic: 'Pump Power',
        choices: [[10, 12, 15, 18, 20, 22, 25, 30, 35, 40], [0.02, 0.03, 0.05, 0.08, 0.1], [2, 3, 5, 6], [0.65, 0.7, 0.75, 0.8]],
        build: ([hs, q, hl, eta]) => {
            const fluid = 1000 * g * q * (hs + hl) / 1000;
            const shaft = fluid / eta;
            return {
                text: `A pump delivers ${q} m³/s of water between open reservoirs with a level difference of ${hs} m. Head losses are ${hl} m and pump efficiency is ${eta * 100}%. What shaft power is required? (ρ = 1000 kg/m³, g = 9.81 m/s²)`,
                unit: 'kW',
                answer: shaft,
                wrong: [fluid, fluid * eta, g * q * hs / eta],
                explanation: `P = ρgQH/η = 1000 × 9.81 × ${q} × ${hs + hl} / ${eta} = ${fmt(shaft)} kW.`,
            };
        },
    },
    {
        topic: 'Drag Force',
        choices: [[10, 15, 20, 25, 30, 35, 40, 45, 50, 55], [0.3, 0.45, 0.8, 1.1], [0.5, 1.2, 2, 2.5]],
        build: ([v, cd, a]) => {
            const force = 0.5 * 1.2 * v ** 2 * cd * a;
            return {
                text: `A body with drag coefficient ${cd} and frontal area ${a} m² moves at ${v} m/s through still air (ρ = 1.2 kg/m³). What is the drag force?`,
                unit: 'N',
                answer: force,
                wrong: [force * 2, force / v, force / cd],
                explanation: `FD = ½ρV²CdA = 0.5 × 1.2 × ${v}² × ${cd} × ${a} = ${fmt(force)} N.`,
            };
        },
    },
];

// Places the correct answer at correctIndex and fills the other slots with distractors.
function toQuestion(id: string, topic: string, problem: Problem, correctIndex: number): TestQuestion {
    const label = (value: number) => `${fmt(value)} ${problem.unit}`.trim();
    const correct = label(problem.answer);
    const candidates = [...problem.wrong, ...[1.25, 1.5, 0.8].map((k) => problem.answer * k)];
    const labels = [...new Set(candidates.map(label))].filter((l) => l !== correct).slice(0, 3);
    labels.splice(correctIndex, 0, correct);

    return {
        id,
        topic,
        text: problem.text,
        options: labels.map((l, i) => ({ val: answerLabels[i], label: l })),
        correctAnswer: answerLabels[correctIndex],
        explanation: problem.explanation,
    };
}

export const testsRepository: TestsRepositoryType = Object.fromEntries(
    Array.from({ length: 10 }, (_, t) => [
        `test${t + 1}`,
        templates.map((template, i) => {
            const values = template.choices.map(
                (list, j) => list[(t * (j === 0 ? 1 : 3) + j) % list.length]
            );
            return toQuestion(`nrq${201 + t * 10 + i}`, template.topic, template.build(values), (t + i) % 4);
        }),
    ])
);

const randomItem = <T>(list: T[]): T => list[Math.floor(Math.random() * list.length)];

function generateQuestionVariant(question: TestQuestion): TestQuestion {
    const template = templates.find((item) => item.topic === question.topic);
    if (!template) return question;

    for (let attempt = 0; attempt < 20; attempt++) {
        const problem = template.build(template.choices.map(randomItem));
        if (problem.text !== question.text) {
            return toQuestion(question.id, question.topic, problem, randomItem([0, 1, 2, 3]));
        }
    }
    throw new Error(`Could not generate a distinct version of question ${question.id}.`);
}

export function generateTestQuestions(testKey: string): TestQuestion[] {
    return (testsRepository[testKey] ?? []).map(generateQuestionVariant);
}