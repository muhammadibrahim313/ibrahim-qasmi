/* Pictures of the projects, drawn as a flow: what goes in, what comes out, with a small example inside.
   Their colours come from the theme (the .flow rules in index.css), so they change with it. */
export type PictureName = 'legal-buddy' | 'dsbro' | 'nano-banana' | 'edunexus' | 'kernel-clone' | 'kaggle-mcp';

const Arrow = ({ d, x, y, turn = 0 }: { d: string; x: number; y: number; turn?: number }) => (
  <><path className="go" d={d} /><path className="tip" transform={`translate(${x} ${y}) rotate(${turn})`} d="M-9 -6 3 0 -9 6Z" /></>
);
const Paper = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => <rect className="paper" x={x} y={y} width={w} height={h} rx="4" />;
const Bottle = ({ x, y, size }: { x: number; y: number; size: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path className="glass" d="M-13 -12q0-8 8-10v-6h10v6q8 2 8 10v34q0 5-5 5h-16q-5 0-5-5z" /><path className="ink" d="M-6 -42h12v14h-12zM-3 -50h6v9h-6z" /><path className="paper" d="M-13 -4h26v19h-26z" />
  </g>
);

const PICTURES: Record<PictureName, { label: string; art: JSX.Element }> = {
  'legal-buddy': {
    label: 'A lease contract goes in. Legal Buddy marks a risky clause, gives a risk score and answers a question about it.',
    art: <>
      <Paper x={16} y={16} w={126} h={178} /><text className="b" x="28" y="38">Lease contract</text><path className="rule" d="M28 52h100M28 64h92M28 76h100M28 88h60M28 148h100M28 160h84M28 172h96" />
      <rect className="key" x="22" y="98" width="114" height="38" /><text className="on" x="28" y="113">7. The tenant pays</text><text className="on" x="28" y="128">all legal costs</text>
      <Arrow d="M142 117C160 117 158 62 172 62" x={176} y={62} /><Arrow d="M142 117C160 117 158 146 172 146" x={176} y={146} />
      <Paper x={182} y={16} w={124} h={80} /><text x="194" y="36">Risk</text><text className="big" x="194" y="66">72%</text><rect className="track" x="194" y="76" width="100" height="8" rx="4" /><rect className="key" x="194" y="76" width="72" height="8" rx="4" />
      <Paper x={182} y={108} w={124} h={86} /><text className="b" x="194" y="128">Who pays?</text><text x="194" y="147">You do, even if</text><text x="194" y="162">you win.</text><text className="mark" x="194" y="182">See clause 7</text>
    </>,
  },
  dsbro: {
    label: 'Two lines of code with dsbro compare three models and show the best one first.',
    art: <>
      <rect className="ink" x="16" y="16" width="288" height="66" rx="4" /><text className="code" x="30" y="43">from <tspan className="hot">dsbro</tspan> import ml</text><text className="code" x="30" y="66">ml.compare(df, target="price")</text>
      <Arrow d="M160 82v16" x={160} y={100} turn={90} /><Paper x={16} y={110} w={288} h={86} />
      {([['LightGBM', 0.91], ['Random forest', 0.88], ['Linear model', 0.79]] as const).map(([name, score], i) => (
        <g key={name}><text className={i ? '' : 'b'} x="28" y={134 + i * 24}>{name}</text><rect className={i ? 'track' : 'key'} x="122" y={123 + i * 24} width={(score - 0.6) * 440} height="14" rx="2" /><text className={i ? '' : 'b'} x={130 + (score - 0.6) * 440} y={134.5 + i * 24}>{score}</text></g>
      ))}
    </>,
  },
  'nano-banana': {
    label: 'One product photo and one sentence become a post, a story and a banner.',
    art: <>
      <Paper x={16} y={16} w={96} h={112} /><Bottle x={64} y={82} size={1.35} />
      <rect className="chip" x="16" y="142" width="118" height="52" rx="10" /><text className="on" x="28" y="164">Put it on marble,</text><text className="on" x="28" y="181">morning light</text>
      <Arrow d="M116 72h26" x={146} y={72} /><Arrow d="M134 168h10" x={148} y={168} />
      <rect className="wash" x="156" y="16" width="70" height="70" /><path className="stone" d="M156 66h70v20h-70z" /><Bottle x={191} y={52} size={0.78} />
      <rect className="wash" x="236" y="16" width="68" height="118" /><path className="stone" d="M236 104h68v30h-68z" /><Bottle x={270} y={92} size={0.9} /><text className="brand" x="270" y="36" textAnchor="middle">Lumina</text>
      <rect className="wash" x="156" y="142" width="148" height="52" /><path className="stone" d="M156 180h148v14h-148z" /><Bottle x={280} y={172} size={0.58} /><text className="brand" x="168" y="172">Lumina</text>
      <text className="out" x="191" y="105" textAnchor="middle">Post, story</text><text className="out" x="191" y="122" textAnchor="middle">and banner</text>
    </>,
  },
  edunexus: {
    label: 'A student says what they need. EduNexus makes a study plan, a summary of the notes and an answer.',
    art: <>
      <rect className="chip" x="16" y="16" width="288" height="42" rx="10" /><text className="on" x="30" y="42">My Python exam is on Friday. Help me.</text>
      <Arrow d="M62 58v18" x={62} y={80} turn={90} /><Arrow d="M160 58v18" x={160} y={80} turn={90} /><Arrow d="M258 58v18" x={258} y={80} turn={90} />
      <Paper x={16} y={90} w={92} h={104} /><text className="b" x="26" y="110">Study plan</text>{['Tue  Lists', 'Wed  Loops', 'Thu  Functions'].map((t, i) => <g key={t}><rect className={i ? 'track' : 'key'} x="26" y={122 + i * 23} width="9" height="9" rx="2" /><text x="40" y={131 + i * 23}>{t.slice(5)}</text></g>)}
      <Paper x={114} y={90} w={92} h={104} /><text className="b" x="124" y="110">Summary</text><path className="rule" d="M124 126h70M124 138h62M124 150h72" /><text className="mark" x="124" y="178">40 pages to 1</text>
      <Paper x={212} y={90} w={92} h={104} /><text className="b" x="222" y="110">Answers</text><text x="222" y="132">What is a</text><text x="222" y="147">loop?</text><text className="mark" x="222" y="170">It repeats</text><text className="mark" x="222" y="184">a step.</text>
    </>,
  },
  'kernel-clone': {
    label: 'Starting a notebook opens its own Kubernetes pod, which runs the code and is removed when you stop.',
    art: <>
      <Paper x={16} y={16} w={136} h={178} /><text className="b" x="28" y="38">sales.ipynb</text><rect className="ink" x="26" y="50" width="116" height="48" rx="3" /><text className="code small" x="32" y="70">load("a.csv")</text><text className="code small" x="32" y="87">len(df)</text><text x="28" y="118">Out: <tspan className="b">1,200</tspan></text>
      <rect className="key" x="26" y="154" width="56" height="28" rx="14" /><text className="on" x="54" y="172" textAnchor="middle">Start</text><rect className="track" x="88" y="154" width="52" height="28" rx="14" /><text x="114" y="172" textAnchor="middle">Stop</text>
      <Arrow d="M152 60h30" x={186} y={60} /><Arrow d="M192 128h-30" x={158} y={128} turn={180} />
      <path className="pod" d="M248 22l52 26v64l-52 26-52-26v-64z" /><text className="onpod b" x="248" y="72" textAnchor="middle">One pod</text><text className="onpod" x="248" y="89" textAnchor="middle">per notebook</text>
      <text className="out" x="248" y="166" textAnchor="middle">Stop, and the</text><text className="out" x="248" y="182" textAnchor="middle">pod is gone</text>
    </>,
  },
  'kaggle-mcp': {
    label: 'A message in the chat sends the file through MCP to Kaggle, and the score comes back.',
    art: <>
      <rect className="chip" x="16" y="16" width="190" height="42" rx="10" /><text className="on" x="30" y="42">Submit my file to Titanic</text>
      <Arrow d="M110 58v24" x={110} y={86} turn={90} />
      <rect className="ink" x="16" y="96" width="122" height="98" rx="4" /><text className="code" x="30" y="122"><tspan className="hot">Kaggle MCP</tspan></text><text className="code small" x="30" y="146">find contest</text><text className="code small" x="30" y="163">upload file</text><text className="code small" x="30" y="180">read score</text>
      <Arrow d="M138 145h26" x={168} y={145} />
      <Paper x={174} y={96} w={130} h={98} /><text className="b" x="186" y="118">submission.csv</text><text x="186" y="140">Accepted</text><text className="big" x="186" y="172">0.787</text><text className="mark" x="266" y="171">score</text>
    </>,
  },
};

const ProjectPicture = ({ name }: { name: PictureName }) => (
  <svg className="flow" viewBox="0 0 320 210" role="img" aria-label={PICTURES[name].label}>{PICTURES[name].art}</svg>
);

export default ProjectPicture;
