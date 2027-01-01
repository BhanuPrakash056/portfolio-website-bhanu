import type { ComponentType, CSSProperties, ReactNode } from "react";
import type { SceneId } from "@/lib/resume";

/**
 * One picture per chapter. The red block is always one piece of work: it starts
 * a chapter stuck and ends it done. Each picture is drawn in its finished
 * state. The motion, from stuck to done, is in app/story.css.
 */

const INK = "var(--ink)";
const BLUE = "var(--blue)";
const RED = "var(--red)";
const SUN = "var(--sun)";
const GREEN = "var(--green)";
const FOG = "var(--fog)";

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
    <Box x={355} y={100} w={135} h={290} fill={BLUE} />
    <Label x={28} y={372} size={34} fill="#fff">
      REVA University
    </Label>
    <Label x={422} y={150} size={26} anchor="middle" fill="#fff">
      First
    </Label>
    <Label x={422} y={180} size={26} anchor="middle" fill="#fff">
      internship
    </Label>
    <Work x={394} y={44} className="climb" />
  </Picture>
);

const Onboarding = () => (
  <>
    <Picture>
      <Box x={16} y={20} w={290} h={366} fill="#fff" />
      <Box x={40} y={44} w={76} />
      <circle cx={78} cy={74} r={13} fill="#fff" />
      <path d="M54 120a24 24 0 0 1 48 0z" fill="#fff" />
      <Label x={132} y={80} size={27}>
        New joiner
      </Label>
      <Label x={132} y={108} size={24} weight={500}>
        Day one
      </Label>
      {["Documents", "Email", "Access"].map((step, i) => {
        const y = 172 + i * 58;
        return (
          <g key={step}>
            <Box x={40} y={y} w={40} fill={FOG} />
            <g className={`tick tick-${i + 1}`}>
              <Box x={40} y={y} w={40} fill={GREEN} />
              <path
                d={`M49 ${y + 20}l9 9 15-19`}
                fill="none"
                stroke="#fff"
                strokeWidth={6}
              />
            </g>
            <Label x={98} y={y + 29} size={26}>
              {step}
            </Label>
          </g>
        );
      })}
      <Box x={16} y={338} w={290} h={48} fill={RED} className="ready" />
      <Label x={161} y={371} size={27} anchor="middle" className="ready-label">
        Ready
      </Label>
      <Box x={16} y={338} w={48} fill={RED} className="onboard" />
    </Picture>
    <p className="head-count">
      <b />
      people ready
    </p>
  </>
);

const Releases = () => (
  <Picture height={310}>
    <Label x={10} y={110} size={92} weight={800} fill="#fff" className="hours">
      Hours
    </Label>
    <Label
      x={10}
      y={110}
      size={92}
      weight={800}
      fill="#fff"
      className="minutes"
    >
      Minutes
    </Label>
    <Box x={10} y={226} w={480} h={18} fill="#fff" opacity={0.25} />
    <Box x={10} y={226} w={160} h={18} fill="#fff" className="track" />
    <Work x={114} y={170} className="release" />
    <Label x={10} y={286} size={26} fill="#fff">
      Release
    </Label>
    <Label x={170} y={286} size={26} anchor="end" fill="#fff" className="live">
      Live
    </Label>
  </Picture>
);

const Person = ({ x }: { x: number }) => (
  <>
    <circle cx={x + 48} cy={82} r={32} />
    <path d={`M${x} 212v-34a48 48 0 0 1 96 0v34z`} />
  </>
);

const Team = () => (
  <Picture>
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <g fill="none" stroke={INK} strokeWidth={5}>
          <Person x={8 + i * 129} />
        </g>
        <g fill={INK} className={i > 0 ? `leaver leaver-${i}` : undefined}>
          <Person x={8 + i * 129} />
        </g>
      </g>
    ))}
    <Box x={366} y={262} w={126} />
    <Label x={429} y={374} size={26} anchor="middle" fill="#fff">
      Shipped
    </Label>
    <Label x={8} y={334} size={30}>
      Dashboard
    </Label>
    <Work x={401} y={280} className="carry" />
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
        fill={i === 8 ? RED : BLUE}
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
      <Box key={x} x={x} y={176} w={90} fill="#fff" />
    ))}
    <Label x={0} y={308} size={28} fill="#fff">
      Alert
    </Label>
    <Label x={250} y={308} size={28} anchor="middle" fill="#fff">
      Upgrade
    </Label>
    <Label x={500} y={308} size={28} anchor="end" fill="#fff">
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
  team: Team,
  migration: Migration,
  agents: Agents,
};
