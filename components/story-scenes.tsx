import type { ComponentType, CSSProperties, ReactNode } from "react";
import type { SceneId } from "@/lib/resume";

/**
 * One picture per chapter. The red block is always one piece of work: it starts
 * a chapter stuck and ends it done. Each picture is drawn in its finished
 * state. The motion, from stuck to done, is in app/story.css. INK and PAPER trade
 * places on light grounds in the dark theme, so a label on INK has to be PAPER.
 */

const INK = "var(--ink)";
const RED = "var(--red)";
const SUN = "var(--sun)";
const GREEN = "var(--green)";
const FOG = "var(--fog)";
const PAPER = "var(--paper)";

interface BoxProps {
  x: number;
  y: number;
  w: number;
  h?: number;
  fill?: string;
  className?: string;
  opacity?: number;
  style?: CSSProperties;
}

const Box = ({ w, h = w, fill = INK, ...props }: BoxProps) => (
  <rect width={w} height={h} fill={fill} {...props} />
);

/** The red block */
const Work = (props: Pick<BoxProps, "x" | "y" | "className">) => (
  <Box w={56} fill={RED} {...props} />
);

interface LabelProps {
  x: number;
  y: number;
  size: number;
  children: ReactNode;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  weight?: number;
  className?: string;
}

const Label = ({
  size,
  anchor = "start",
  weight = 700,
  fill = INK,
  ...props
}: LabelProps) => (
  <text
    fontSize={size}
    fontWeight={weight}
    textAnchor={anchor}
    fill={fill}
    {...props}
  />
);

const Picture = ({
  height = 400,
  children,
}: {
  height?: number;
  children: ReactNode;
}) => <svg viewBox={`0 0 500 ${height}`}>{children}</svg>;

const University = () => (
  <Picture>
    <Box x={10} y={310} w={116} h={80} />
    <Box x={125} y={240} w={116} h={150} />
    <Box x={240} y={170} w={116} h={220} />
    <Label x={183} y={276} size={23} anchor="middle" fill={PAPER}>
      Ethereum
    </Label>
    <Label x={298} y={206} size={23} anchor="middle" fill={PAPER}>
      Reva Coin
    </Label>
    <g className="coin">
      <circle cx={298} cy={268} r={40} fill={SUN} />
      <circle
        cx={298}
        cy={268}
        r={30}
        fill="none"
        stroke={INK}
        strokeWidth={4}
      />
      <Label x={298} y={283} size={42} weight={800} anchor="middle">
        R
      </Label>
    </g>
    <Box x={355} y={100} w={135} h={290} fill={GREEN} />
    <Label x={28} y={372} size={34} fill={PAPER}>
      REVA University
    </Label>
    <Label x={422} y={150} size={26} anchor="middle" fill={PAPER}>
      First
    </Label>
    <Label x={422} y={180} size={26} anchor="middle" fill={PAPER}>
      internship
    </Label>
    <Work x={394} y={44} className="climb" />
  </Picture>
);

/** The emails HR had to go through before: where each one starts */
const EMAILS = [
  { x: 352, y: 96, turn: -14 },
  { x: 424, y: 128, turn: 11 },
  { x: 366, y: 190, turn: 7 },
  { x: 432, y: 226, turn: -9 },
  { x: 376, y: 284, turn: -18 },
];

const Onboarding = () => (
  <>
    <Picture>
      <Box x={16} y={20} w={310} h={366} fill={PAPER} />
      <Box x={16} y={20} w={310} h={64} />
      <Label x={38} y={61} size={27} fill={PAPER}>
        Onboarding platform
      </Label>
      {["Front end", "API", "Database"].map((step, i) => {
        const y = 128 + i * 64;
        return (
          <g key={step}>
            <Box x={40} y={y} w={44} fill={FOG} />
            <g className={`tick tick-${i + 1}`}>
              <Box x={40} y={y} w={44} fill={GREEN} />
              <path
                d={`M50 ${y + 22}l10 10 16-21`}
                fill="none"
                stroke={PAPER}
                strokeWidth={6}
              />
            </g>
            <Label x={104} y={y + 32} size={27}>
              {step}
            </Label>
          </g>
        );
      })}
      <Box x={16} y={332} w={310} h={54} fill={RED} className="ready" />
      <Label
        x={171}
        y={368}
        size={28}
        anchor="middle"
        fill="var(--night)"
        className="ready-label"
      >
        Live
      </Label>
      <Box x={16} y={332} w={54} fill={RED} className="onboard" />
      <Label x={352} y={61} size={30} className="before">
        Emails
      </Label>
      {EMAILS.map(({ x, y, turn }, i) => (
        <g
          key={turn}
          className="email"
          style={
            {
              "--i": i,
              "--dx": `${32 - x}px`,
              "--dy": `${130 - y}px`,
            } as CSSProperties
          }
        >
          <g transform={`rotate(${turn} ${x + 30} ${y + 21})`}>
            <path
              d={`M${x} ${y}h60v42h-60zl30 24 30-24`}
              fill={PAPER}
              stroke={INK}
              strokeWidth={4}
            />
          </g>
        </g>
      ))}
    </Picture>
    <p className="credit">
      Built
      <br />
      by me
    </p>
  </>
);

const Releases = () => (
  <Picture>
    {["Vue", "Nuxt"].map((name, i) => {
      const x = 10 + i * 250;
      return (
        <g key={name} style={{ "--i": i } as CSSProperties}>
          <Box x={x} y={10} w={230} h={92} fill={PAPER} />
          <Label x={x + 22} y={73} size={48} weight={800}>
            {name}
          </Label>
          <g className="version-2">
            <Box x={x + 156} y={22} w={62} h={68} fill={FOG} />
            <Label x={x + 187} y={73} size={48} weight={800} anchor="middle">
              2
            </Label>
          </g>
          <g className="version-3">
            <Box x={x + 156} y={22} w={62} h={68} fill={SUN} />
            <Label
              x={x + 187}
              y={73}
              size={48}
              weight={800}
              anchor="middle"
              fill="var(--night)"
            >
              3
            </Label>
          </g>
        </g>
      );
    })}
    <Label x={10} y={204} size={50} weight={800} fill={INK} className="manual">
      By hand: hours
    </Label>
    <Label
      x={10}
      y={204}
      size={50}
      weight={800}
      fill={INK}
      className="automatic"
    >
      Automatic: minutes
    </Label>
    <Box x={45} y={297} w={410} h={16} fill={INK} opacity={0.25} />
    <Box x={45} y={297} w={410} h={16} fill={GREEN} className="track" />
    {["Build", "Deploy", "Live"].map((step, i) => (
      <g key={step}>
        <Box x={10 + i * 200} y={265} w={80} fill={INK} />
        <Label x={50 + i * 200} y={380} size={27} anchor="middle" fill={INK}>
          {step}
        </Label>
      </g>
    ))}
    <Work x={422} y={277} className="release" />
  </Picture>
);

const Dashboard = () => (
  <Picture>
    <Box x={10} y={132} w={480} h={260} fill={FOG} />
    <Box x={10} y={132} w={480} h={54} />
    <Label x={32} y={169} size={27} fill={PAPER}>
      Dashboard
    </Label>
    {["Code", "Tickets", "Pipelines"].map((source, i) => {
      const x = 10 + i * 168;
      return (
        <g key={source} style={{ "--i": i } as CSSProperties}>
          <Box
            x={x + 44}
            y={206}
            w={56}
            fill={[GREEN, SUN, RED][i]}
            className="deliver"
          />
          <Box x={x} y={10} w={144} h={72} />
          <Label x={x + 72} y={55} size={27} anchor="middle" fill={PAPER}>
            {source}
          </Label>
        </g>
      );
    })}
    {["Apps are healthy", "Pipelines are healthy"].map((check, i) => {
      const y = 284 + i * 52;
      return (
        <g key={check}>
          <Box x={54} y={y} w={40} fill={PAPER} />
          <g className={`tick tick-${i + 2}`}>
            <Box x={54} y={y} w={40} fill={GREEN} />
            <path
              d={`M63 ${y + 20}l9 9 15-19`}
              fill="none"
              stroke={PAPER}
              strokeWidth={6}
            />
          </g>
          <Label x={112} y={y + 30} size={27}>
            {check}
          </Label>
        </g>
      );
    })}
  </Picture>
);

/** Where each page starts, before it is gathered into the portal */
const PAGES = [
  { dx: -70, dy: -60, turn: -16 },
  { dx: 40, dy: -86, turn: 12 },
  { dx: 66, dy: -40, turn: 21 },
  { dx: -64, dy: 2, turn: 14 },
  { dx: -14, dy: -30, turn: -11 },
  { dx: 70, dy: 6, turn: -19 },
];

const Portal = () => (
  <Picture>
    <Label x={10} y={36} size={32} fill={PAPER} className="before">
      Docs all over the place
    </Label>
    <g className="portal">
      <Box x={60} y={10} w={380} h={382} fill={PAPER} />
      <Box x={60} y={10} w={380} h={56} />
      <Label x={82} y={48} size={27} fill={PAPER}>
        Developer portal
      </Label>
      <Box x={82} y={84} w={336} h={52} fill={FOG} />
      <Box x={82} y={84} w={336} h={52} fill={SUN} className="search" />
      <Label x={100} y={119} size={27}>
        Search the docs
      </Label>
    </g>
    {PAGES.map(({ dx, dy, turn }, i) => {
      const x = 82 + (i % 3) * 120;
      const y = 156 + Math.floor(i / 3) * 116;
      return (
        <g
          key={turn}
          className="page"
          style={
            {
              "--i": i,
              "--dx": `${dx}px`,
              "--dy": `${dy}px`,
              "--turn": `${turn}deg`,
            } as CSSProperties
          }
        >
          <Box x={x} y={y} w={96} h={100} fill={FOG} />
          {i === 4 ? (
            <Work x={x + 20} y={y + 22} />
          ) : (
            <path
              d={`M${x + 14} ${y + 26}h68m-68 24h68m-68 24h40`}
              stroke={INK}
              strokeWidth={8}
            />
          )}
        </g>
      );
    })}
    <rect
      x={196}
      y={266}
      width={108}
      height={112}
      fill="none"
      stroke={SUN}
      strokeWidth={12}
      className="found"
    />
  </Picture>
);

const Migration = () => (
  <Picture height={370}>
    {[
      { x: 8, name: "Old system" },
      { x: 286, name: "New system" },
    ].map(({ x, name }) => (
      <g key={name}>
        <rect
          x={x}
          y={72}
          width={206}
          height={206}
          fill="none"
          stroke={INK}
          strokeWidth={6}
        />
        <Label x={x - 3} y={54} size={28}>
          {name}
        </Label>
      </g>
    ))}
    {Array.from({ length: 9 }, (_, i) => (
      <Box
        key={i}
        x={301 + (i % 3) * 61}
        y={87 + Math.floor(i / 3) * 61}
        w={54}
        fill={i === 8 ? RED : GREEN}
        className="move"
        style={{ "--i": i } as CSSProperties}
      />
    ))}
    <Label x={5} y={350} size={56} weight={800}>
      Errors: 0
    </Label>
  </Picture>
);

const Agents = () => (
  <Picture height={330}>
    <g fill="none" stroke={SUN} strokeWidth={12}>
      <path d="M455 175V80H45v78" />
      <path d="M25 142l20 24 20-24" />
    </g>
    <Box x={45} y={214} w={410} h={14} fill={SUN} />
    {[0, 205, 410].map((x) => (
      <Box key={x} x={x} y={176} w={90} fill={PAPER} />
    ))}
    <Label x={0} y={308} size={28} fill={PAPER}>
      Alert
    </Label>
    <Label x={250} y={308} size={28} anchor="middle" fill={PAPER}>
      Upgrade
    </Label>
    <Label x={500} y={308} size={28} anchor="end" fill={PAPER}>
      Tests passed
    </Label>
    <Work x={427} y={193} className="agent agent-1" />
    <Work x={222} y={52} className="agent agent-2" />
  </Picture>
);

export const SCENES: Record<SceneId, ComponentType> = {
  university: University,
  onboarding: Onboarding,
  releases: Releases,
  dashboard: Dashboard,
  portal: Portal,
  migration: Migration,
  agents: Agents,
};
