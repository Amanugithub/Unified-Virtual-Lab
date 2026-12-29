import { memo } from 'react'
import type { Inputs } from './contracts'
import katex from 'katex'
import 'katex/contrib/mhchem'
import 'katex/dist/katex.min.css'
import './math.css'

// Preserve powers of ten when a calculated value is substituted into a formula.
export function texNumber(value: string) {
  return value.replace(
    /^(-?[\d.]+)e([+-]?\d+)$/,
    (_, mantissa, power) => mantissa + '\\times10^{' + Number(power) + '}',
  )
}

export const Formula = memo(function Formula({ tex }: { tex: string }) {
  return (
    <span
      className="formula"
      dangerouslySetInnerHTML={{
        __html: katex.renderToString(tex, {
          trust: false,
          throwOnError: true,
          output: 'htmlAndMathml',
        }),
      }}
    />
  )
})

// Plain strings remain the storage format for observations and native controls.
const symbols: Record<string, string> = {
  'pH = −log₁₀[H₃O⁺]': String.raw`\mathrm{pH}=-\log_{10}[\ce{H3O+}]`,
  '[OH⁻] = Kw / [H₃O⁺]': String.raw`[\ce{OH-}]=\frac{K_w}{[\ce{H3O+}]}`,
  'Eₙ = −2.18 × 10⁻¹⁸/n² J': String.raw`E_n=-\frac{2.18\times10^{-18}}{n^2}\,\mathrm{J}`,
  'hc/|ΔE|': String.raw`\frac{hc}{|\Delta E|}`,
  'h = 6.63 × 10⁻³⁴ J·s': String.raw`h=6.63\times10^{-34}\,\mathrm{J\,s}`,
  'c = 3.0 × 10⁸ m/s': String.raw`c=3.0\times10^8\,\mathrm{m/s}`,
  'y = y₀ + v₀t − gt²/2': String.raw`y=y_0+v_0t-\tfrac12 gt^2`,
  'v = v₀ − gt': 'v=v_0-gt',
  '[f(a + h) − f(a)] / h': String.raw`\frac{f(a+h)-f(a)}{h}`,
  '((u + 1)² − 1)/u + k': String.raw`\frac{(u+1)^2-1}{u}+k`,
  '1/u + k': String.raw`\frac1u+k`,
  '⌊u⌋ + k': String.raw`\lfloor u\rfloor+k`,
  'A ⇌ B': String.raw`\ce{A <=> B}`,
  'kf[A]': 'k_f[A]',
  'kr[B]': 'k_r[B]',
  'H₃O⁺': String.raw`\ce{H3O+}`,
  'OH⁻': String.raw`\ce{OH-}`,
  'Cu²⁺': String.raw`\ce{Cu^2+}`,
  'Ag⁺': String.raw`\ce{Ag+}`,
  ΔE: String.raw`\Delta E`,
  Kw: 'K_w',
  'PV = nRT': 'PV=nRT',
  'm/s²': String.raw`\mathrm{m/s^2}`,
  'm³': String.raw`\mathrm{m^3}`,
  'cm³': String.raw`\mathrm{cm^3}`,
  'mol²/L²': String.raw`\mathrm{mol^2/L^2}`,
  's⁻¹': String.raw`\mathrm{s^{-1}}`,
  's²': String.raw`\mathrm{s^2}`,

  'x²': 'x^2',
  '2^(−1/T)': '2^{-1/T}',
  'F = 96,500 C/mol': String.raw`F=96{,}500\,\mathrm{C/mol}`,
  'c = 4186 J/(kg·K)': String.raw`c=4186\,\mathrm{J/(kg\,K)}`,
  'R = 8.314 J/(mol·K)': String.raw`R=8.314\,\mathrm{J/(mol\,K)}`,
  'f(x) = x²': 'f(x)=x^2',
  'f(x) = |x|': 'f(x)=|x|',
  'h = −0.1': 'h=-0.1',
  'h = -0.1': 'h=-0.1',
  '−1': '-1',
  'h = 0.1': 'h=0.1',
  'a = 1': 'a=1',
  'x = 1': 'x=1',
  'x = 2': 'x=2',
  'x, y ≥ 0': 'x,y\\ge0',
  '0x + 0y ≤ 0': '0x+0y\\le0',
  'n = 1 to 6': '1\\le n\\le 6',
  'n = 8': 'n=8',

  'J/kg·K': String.raw`\mathrm{J/(kg\,K)}`,
  '−x²': '-x^2',
  '|x|': '|x|',
  '|u|': '|u|',
  'f(x)': 'f(x)',
  'x ≠ ': 'x\\ne ',
  '≥': '\\ge',
  '≤': '\\le',
  '→': '\\to',
  '×': '\\times',
  '≈': '\\approx',
}
const matches = new RegExp(
  '(' +
    Object.keys(symbols)
      .sort((a, b) => b.length - a.length)
      .map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('|') +
    ')',
  'g',
)
export const Notation = memo(function Notation({ text }: { text: string }) {
  if (['x', 'y', 'A', 'B', 'Y'].includes(text)) return <Formula tex={text} />
  const field =
    /^(Fixed point|Signed step|Horizontal shift|Vertical shift|Start|End|Probe|All real|Objective|Input) ([abhkxyAB])$/.exec(
      text,
    )
  if (field)
    return (
      <>
        {field[1]} <Formula tex={field[2]} />
      </>
    )
  const component = /^(I{1,2}|A|B) · ([xy]) (coefficient|\(units\))$/.exec(text)
  if (component)
    return (
      <>
        {component[1]} · <Formula tex={component[2]} /> {component[3]}
      </>
    )
  const number = texNumber(text)
  if (number !== text) return <Formula tex={number} />
  const degrees = /^(-?[\d.]+)°$/.exec(text)
  if (degrees) return <Formula tex={degrees[1] + '^\\circ'} />
  const reciprocal = /^−1 \/ \(([-\d.e+]+)\)$/.exec(text)
  if (reciprocal) return <Formula tex={'-\\frac{1}{' + texNumber(reciprocal[1]) + '}'} />
  if (/^\(-?[\d.]+, -?[\d.]+\)$/.test(text)) return <Formula tex={text} />
  if (/^\d+ → \d+$/.test(text)) return <Formula tex={text.replace('→', '\\to')} />
  const fraction = /^(\d+)\/(\d+) ≈ ([\d.]+)$/.exec(text)
  if (fraction)
    return <Formula tex={String.raw`\frac{${fraction[1]}}{${fraction[2]}}\approx ${fraction[3]}`} />
  return (
    <>{text.split(matches).map((s, i) => (i % 2 ? <Formula key={i} tex={symbols[s]} /> : s))}</>
  )
})

const equations: Record<string, string[]> = {
  'ACT-31': ['\\vec E=kq\\hat r/r^2', 'V=kq/r'],
  'ACT-32': ['\\mathcal E=-N\\,d\\Phi/dt', 'I=\\mathcal E/R'],
  'ACT-33': ['p=mv', 'J=\\Delta p'],
  'ACT-34': ['F=-kx', 'T=2\\pi\\sqrt{m/k}'],
  'ACT-35': ['A_1v_1=A_2v_2', 'P+\\rho v^2/2+\\rho gh=\\text{constant}'],
  'ACT-36': ['\\mathrm{C_nH_{2n+2}O}', "\\mathrm{R{-}OH}\\quad\\mathrm{R{-}O{-}R'}"],
  'ACT-37': ['0\\leq \\ell<n', 'm_\\ell=-\\ell,\\ldots,\\ell'],
  'ACT-38': ['Z=N_p', 'N_e=Z\\quad\\text{(neutral)}'],
  'ACT-39': ['n_+z_++n_-z_-=0', 'Q=ze'],
  'ACT-40': [
    'E^\\circ=E^\\circ_{\\rm cathode}-E^\\circ_{\\rm anode}',
    'E=E^\\circ-\\frac{0.05916}{n}\\log Q',
  ],
  'ACT-41': ['x^2+y^2=z^2', 'z=h+x\\tan\\theta'],
  'ACT-42': ['y=A f(B(x-C))+D', 'T_{\\sin,\\cos}=360^\\circ/\\lvert B\\rvert'],
  'ACT-43': ["f'(x)=0,\\quad f''(x)<0\\Rightarrow\\text{local max}"],
  'ACT-44': ['(g\\circ f)(x)=g(f(x))', 'f^{-1}(f(x))=x'],
  'ACT-45': ['P(n,r)=\\frac{n!}{(n-r)!}', '\\binom nr=\\frac{P(n,r)}{r!}'],
  'ACT-46': ['\\tau=rF\\sin\\theta', '\\alpha=\\tau/I'],
  'ACT-47': ['\\mathcal E=NBA\\omega\\sin\\theta', '\\tau=NIAB\\sin\\theta'],
  'ACT-48': ['C=Q/V', '\\tau=RC'],
  'ACT-49': ['A=Z+N', 'E_b=\\Delta m c^2'],
  'ACT-50': ['np=n_i^2', 'I=I_s(e^{V/(\\eta V_T)}-1)'],
  'ACT-51': ['D=N_{\\rm bonded}+N_{\\rm lone\\ pairs}'],
  'ACT-52': ['O_{t+1}=O_t+\\text{gains}-\\text{losses}'],
  'ACT-53': ['N=N_c/8+N_e/4+N_f/2+N_i'],
  'ACT-54': ['\\ce{Fe -> Fe^2+ + 2e^-}', '\\ce{Zn -> Zn^2+ + 2e^-}'],
  'ACT-55': ['X=\\frac{n_{\\rm used}}{n_{\\rm feed}}'],
  'ACT-56': ['z=a+bi', 'r=\\sqrt{a^2+b^2}'],
  'ACT-57': ['\\bar x=\\frac{1}{n}\\sum x_i', 'e=\\bar x-\\mu'],
  'ACT-58': ['i=r/12', 'B_{t+1}=(1+i)B_t+C_t'],
  'ACT-59': ['\\frac a{\\sin A}=\\frac b{\\sin B}', 'a^2=b^2+c^2-2bc\\cos A'],
  'ACT-60': ['A=\\int_a^b\\lvert f-g\\rvert\\,dx', 'V=\\pi\\int_a^b(R^2-r^2)\\,dx'],
  'ACT-61': ['K+U+Q=E_0'],
  'ACT-62': ['a_c=v^2/r'],
  'ACT-63': ['Q=mc\\Delta T,\\quad Q=mL'],
  'ACT-64': ['x_{hit}=x_c+h_c\\tan\\theta'],
  'ACT-65': ['V_s/V_p=N_s/N_p'],
  'ACT-66': ['2E|b|\\sin(\\theta/2)=kZ_1Z_2e^2\\cos(\\theta/2)'],
  'ACT-67': ['K_{max}=\\max(0,hf-\\phi)'],
  'ACT-68': ['BO=(N_b-N_a)/2'],
  'ACT-69': ['k=Ae^{-E_a/(RT)}'],
  'ACT-70': ['pH=pK_a+\\log_{10}([A^-]/[HA])'],
  'ACT-71': ['P=A+t\\mathbf{d}'],
  'ACT-72': ['\\frac{(x-a)(x-b)}{(x-a)(x-c)}'],
  'ACT-73': [
    "(fg)'=f'g+fg'",
    "(f/g)'=\\frac{f'g-fg'}{g^2}",
    "(f\\circ g)'=f'(g(x))g'(x)",
    "(f+g)'=f'+g'",
    "(f-g)'=f'-g'",
  ],
  'ACT-74': ['\\frac{dh}{dt}=\\frac{dV/dt}{dV/dh}'],
  'ACT-76': ['T_R=\\frac{W\\cos\\alpha}{\\sin(\\alpha+\\beta)}'],
  'ACT-77': ['\\vec B=\\frac{B_0}{r^3}(3(\\hat m\\cdot\\hat r)\\hat r-\\hat m)+\\vec B_E'],
  'ACT-78': ['B=\\frac{\\mu_0 NI}{l/\\mu_r+g},\\quad F=\\frac{B^2 A}{2\\mu_0}'],
  'ACT-79': ['P_c=kA\\Delta T/L,\\quad P_h=hA\\Delta T'],
  'ACT-80': ['\\Delta L=\\alpha L_0\\Delta T'],
  'ACT-81': ['d=vt/2'],
  'ACT-82': ['R=\\rho L/A,\\quad I=V/R'],
  'ACT-83': ['K_b(A^-)=K_w/K_a(HA)'],
  'ACT-84': ['I=V\\kappa A/d'],
  'ACT-85': ['\\mathrm{Fe}^{2+}\\rightarrow\\mathrm{Fe}^{3+}+e^-'],
  'ACT-86': ['\\log_{10}P_{mmHg}=A-B/(C+T)'],
  'ACT-87': ['2RCOO^-+Ca^{2+}\\rightarrow (RCOO)_2Ca\\downarrow'],
  'ACT-88': ['t_*=(P-A)\\cdot\\hat u,\\quad F=A+t_*\\hat u'],
  'ACT-89': ['\\Pi=q[p(1-d)-c]-F'],
  'ACT-91': ['I=V(1-e^{-t/\\tau})/R'],
  'ACT-92': [
    'I=\\max(0,(V_s-V_f)/R)',
    'I=0',
    'V_R=\\min(V_s,I_{ph}R)',
    'V_L=\\min(V_Z,V_s R_L/(R+R_L))',
  ],
  'ACT-93': ['V_C=V_0e^{-t/(RC)}'],
  'ACT-94': ['I_E=I_B+I_C,\\quad I_C=\\beta I_B\\; (\\text{active})'],
  'ACT-95': ['P=IV,\\quad t=Q/I'],
  'ACT-96': ['\\vec A\\cdot\\vec B=AB\\cos\\theta', '|\\vec A\\times\\vec B|=AB\\sin\\theta'],
  'ACT-97': ['v=r(\\omega_0+\\alpha t)'],
  'ACT-98': ['g=GM/(R+h)^2'],
  'ACT-99': ['P_g=g\\sum_i\\rho_i h_i', 'F_b=g\\sum_i\\rho_i V_{\\rm displaced,i}'],
  'ACT-100': ['P_{\\rm abs}=P_g+P_{\\rm atm}', 'P_{\\rm abs}V=nRT'],
  'ACT-101': [
    'N_e=Z\\quad(\\text{neutral atom})',
    'N_{\\rm max}=2(2\\ell+1)\\quad(\\text{subshell})',
  ],
  'ACT-102': ['\\cos\\theta=-1/(n-1)'],
  'ACT-103': ['U=r^{-12}-2ar^{-6},\\quad D=a^2'],
  'ACT-104': ['\\xi_{\\rm max}=\\min(n_{\\rm acid},n_{\\rm base})'],
  'ACT-105': ['n=Q/(zF)'],
  'ACT-106': ['N_{\\rm links}=N_{\\rm monomers}-1'],
  'ACT-107': ['\\varepsilon=\\Delta L/L_0'],
  'ACT-108': ['N_0=N_{\\rm soil}+N_{\\rm plants}+N_{\\rm water}+N_{\\rm air}'],
  'ACT-109': ['\\sigma T^4(1-\\epsilon/2)=S(1-\\alpha)/4'],
  'ACT-110': ['\\mathrm{pH}=-\\log_{10}[\\mathrm{H}^+]'],
  'ACT-111': ['E_{\\rm kWh}=P_{\\rm kW}t_{\\rm h}'],
  'ACT-112': ['Q=(m_{\\rm in}-m_{\\rm out})c^2'],
  'ACT-113': ['N=N_0 t\\,2^{-n}/r^2'],
  'ACT-114': ['T=\\sum_i r_i B_i'],
  'ACT-115': ['m_{\\rm collected}=m_{\\rm theoretical}Y/100'],
  'ACT-116': ['Q_c=K_c\\quad(\\text{equilibrium})'],
  'ACT-117': ['m=\\eta n_e M/z'],
  'ACT-118': ['PV=nRT'],
  'ACT-119': ['n_{\\rm soda}=\\min(n_{\\rm salt}/2,n_{\\rm limestone})'],
  'ACT-120': ['m_{\\rm in}+m_{\\rm added}=m_{\\rm out}+m_{\\rm lost}'],
  'ACT-90': ['\\max(ax+by),\\quad 2x+y\\le H,\\ x+2y\\le S'],
  'ACT-75': ['C=qp+F'],
  'ACT-01': ['y=y_0+v_0t-\\tfrac12gt^2', 'v=v_0-gt'],
  'ACT-02': ["f'(a)=\\lim_{h\\to0}\\frac{f(a+h)-f(a)}{h}"],
  'ACT-03': ['\\mathrm{pH}=-\\log_{10}[\\ce{H3O+}]', 'K_w=[\\ce{H3O+}][\\ce{OH-}]'],
  'ACT-04': ['\\vec R=\\vec A+\\vec B', '|\\vec R|=\\sqrt{R_x^2+R_y^2}'],
  'ACT-05': ['u=x-h', 'f(x)=g(u)+k'],
  'ACT-06': ['\\bar x=\\frac{1}{n}\\sum_i x_i', '\\sigma^2=\\frac{1}{n}\\sum_i(x_i-\\bar x)^2'],
  'ACT-07': ['\\max(ux+vy)', 'x,y\\ge0'],
  'ACT-08': ['P(E)=\\frac{|E|}{|\\Omega|}', '\\hat p=\\frac{\\text{matches}}{\\text{trials}}'],
  'ACT-09': ['x=v_{0x}t', 'y=y_0+v_{0y}t-\\tfrac12gt^2'],
  'ACT-10': ['Q=mc\\Delta T', 'Q_{\\rm water}=-Q_{\\rm sample}'],
  'ACT-11': ['F_B=\\rho_{\\rm liquid}gV_{\\rm displaced}', 'W=mg'],
  'ACT-12': ['PV=nRT'],
  'ACT-13': [
    'E_n=-\\frac{2.18\\times10^{-18}}{n^2}\\,\\mathrm{J}',
    '\\lambda=\\frac{hc}{|\\Delta E|}',
  ],
  'ACT-14': ['\\ce{A <=> B}', '\\frac{d[B]}{dt}=k_f[A]-k_r[B]'],
  'ACT-15': ['Q=It', 'm=\\frac{QM}{zF}'],
  'ACT-16': ['\\int_a^b f(x)\\,dx', 'A=\\int_{\\min(a,b)}^{\\max(a,b)}|f(x)|\\,dx'],
  'ACT-17': ['p_g=\\rho g\\Delta h', 'p_{\\rm abs}=p_{\\rm atm}+p_g'],
  'ACT-18': ['a_n=a_1+(n-1)d', 'a_n=a_1r^{n-1}', 'S_n=\\sum_{i=1}^n a_i'],
  'ACT-19': [
    '\\text{OR}: A+B',
    '\\text{AND}: A\\cdot B',
    '\\text{NOT}: \\overline{A}',
    '\\text{NAND}: \\overline{A\\cdot B}',
    '\\text{NOR}: \\overline{A+B}',
  ],
  'ACT-20': ['N(t)=N_0\\,2^{-t/T}', 'A=\\frac{\\ln 2}{T}N'],
  'ACT-21': ["P'=RP+t"],
  'ACT-22': ['\\det A=ad-bc', 'AA^{-1}=I\\quad(\\det A\\ne 0)'],
  'ACT-23': ['y=m_1x+b_1', 'y=m_2x+b_2'],
  'ACT-24': ['f_s\\le\\mu_s N', 'f_k=\\mu_k N', 'F_{\\rm net}=ma'],
  'ACT-25': ['V=IR', 'R_s=R_1+R_2', 'R_p^{-1}=R_1^{-1}+R_2^{-1}'],
  'ACT-26': ['\\frac{F_1}{A_1}=\\frac{F_2}{A_2}', 'A_1d_1=A_2d_2'],
  'ACT-27': ['T^2=a^3', 'M=E-e\\sin E'],
  'ACT-28': ['\\bar m=f m_1+(1-f)m_2'],
  'ACT-29': ['K=\\frac{x^2}{C-x}', '\\%\\,\\mathrm{ionisation}=100x/C'],
  'ACT-30': ['\\ce{HCl + NaOH -> NaCl + H2O}', 'C_aV_a=C_bV_{\\rm eq}'],
}
export function Equations({ activity, inputs }: { activity: string; inputs: Inputs }) {
  const all =
    activity === 'ACT-110' && inputs.mode
      ? [inputs.mode === 1 ? '\\ce{NO2 + h\\nu -> NO + O}' : '\\ce{O3 + O -> 2O2}']
      : activity === 'ACT-85' && inputs.kind === 2
        ? ['SO_3^{2-}+2OH^-\\rightarrow SO_4^{2-}+H_2O+2e^-']
        : activity === 'ACT-90' && inputs.mode
          ? ['\\min C=\\sum_{i,j} c_{ij}x_{ij}', 'x_{ij}\\ge 0']
          : equations[activity]
  const formulas =
    activity === 'ACT-92'
      ? [all[inputs.mode === 0 ? inputs.reverse : inputs.mode + 1]]
      : activity === 'ACT-66' && inputs.tube
        ? ['F_y=e(vB-E)']
        : activity === 'ACT-24' && inputs.angle
          ? ['N=mg\\cos\\theta', 'F_{net}=F+mg\\sin\\theta-f']
          : activity === 'ACT-73'
            ? [all[inputs.rule]]
            : activity === 'ACT-62' && inputs.release
              ? ['\\mathbf a=0', '\\mathbf r=\\mathbf r_0+t\\mathbf v_0']
              : activity === 'ACT-07' && inputs.minimize
                ? ['\\min(ux+vy)', all[1]]
                : activity === 'ACT-18'
                  ? [all[inputs.kind], all[2]]
                  : activity === 'ACT-13' && inputs.from === inputs.to
                    ? [all[0]]
                    : all
  return (
    formulas && (
      <div className="equations" aria-label="Model equations">
        {formulas.map((tex) => (
          <Formula key={tex} tex={tex} />
        ))}
      </div>
    )
  )
}
