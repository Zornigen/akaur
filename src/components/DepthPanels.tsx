import type { PointerEvent, ReactNode } from "react";
import { experiments } from "@/content/story";
import { useT } from "@/i18n";

/** Wrapper that exposes cursor position to CSS for a soft follow-light. */
function Lit({ children, className }: { children: ReactNode; className?: string }) {
  const onPointer = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <div className={`lit ${className ?? ""}`} onPointerMove={onPointer}>
      <span className="lit__light" aria-hidden="true" />
      {children}
    </div>
  );
}

const dump: [string, string, string][] = [
  ["00000000", "4E 54 46 30  02 00 00 00  00 04 00 04  05 00 00 00", "NTF0............"],
  ["00000010", "44 58 54 35  01 00 00 00  20 00 00 00  A0 41 00 00", "DXT5.... ....A.."],
  ["00000020", "07 00 00 00  00 00 80 3F  CD CC 4C 3E  00 00 00 00", ".......?..L>...."],
  ["00000030", "74 65 78 5F  61 72 6D 6F  72 5F 30 32  00 00 00 00", "tex_armor_02...."],
  ["00000040", "89 50 4E 47  0D 0A 1A 0A  00 00 00 0D  49 48 44 52", ".PNG........IHDR"],
];

/**
 * Section 04 atmosphere: a proprietary resource header read by hand, and the
 * shader that eventually consumes it. Not documentation — evidence.
 */
export function DepthPanels() {
  const t = useT();
  const d = experiments.depth;

  return (
    <div className="depth">
      <Lit className="depth__hex">
        <header className="depth__bar">
          <span className="mono">{d.hexFile}</span>
          <span className="mono dim">{t(d.hexNote)}</span>
        </header>

        <pre className="code code--hex" aria-label={t(d.hexAria)}>
          {dump.map(([off, bytes, ascii]) => (
            <span className="hexrow" key={off}>
              <span className="hexrow__off">{off}</span>
              <span className="hexrow__bytes">{bytes}</span>
              <span className="hexrow__ascii">|{ascii}|</span>
            </span>
          ))}
        </pre>

        <ul className="depth__ann">
          {d.ann.map((a) => (
            <li key={a.b}>
              <b>{a.b}</b>
              {t(a.v)}
            </li>
          ))}
        </ul>
      </Lit>

      <Lit className="depth__shader">
        <header className="depth__bar">
          <span className="mono">surface.hlsl</span>
          <span className="mono dim">ps_5_0</span>
        </header>

        <pre className="code" aria-label={t(d.shaderAria)}>
          <code>
            <span className="c-com">{"// tangent-space normal, Z reconstructed\n"}</span>
            <span className="c-key">float3</span> <span className="c-fn">SampleNormal</span>
            {"("}
            <span className="c-key">float2</span> uv{")"}
            {"\n{\n    "}
            <span className="c-key">float2</span> xy = NormalMap.
            <span className="c-fn">Sample</span>
            {"(LinearWrap, uv).ag * "}
            <span className="c-num">2.0</span>
            {" - "}
            <span className="c-num">1.0</span>
            {";\n    "}
            <span className="c-key">float</span>
            {"  z  = "}
            <span className="c-fn">sqrt</span>
            {"("}
            <span className="c-fn">saturate</span>
            {"("}
            <span className="c-num">1.0</span>
            {" - "}
            <span className="c-fn">dot</span>
            {"(xy, xy)));\n    "}
            <span className="c-key">return</span> <span className="c-fn">normalize</span>
            {"("}
            <span className="c-fn">mul</span>
            {"("}
            <span className="c-key">float3</span>
            {"(xy, z), TBN));\n}\n\n"}
            <span className="c-key">float3</span> <span className="c-fn">Shade</span>
            {"(Surface s, Light l)\n{\n    "}
            <span className="c-key">float3</span>
            {" h   = "}
            <span className="c-fn">normalize</span>
            {"(l.dir + s.view);\n    "}
            <span className="c-key">float</span>
            {"  nl  = "}
            <span className="c-fn">saturate</span>
            {"("}
            <span className="c-fn">dot</span>
            {"(s.n, l.dir));\n    "}
            <span className="c-key">float</span>
            {"  ndf = "}
            <span className="c-fn">D_GGX</span>
            {"("}
            <span className="c-fn">dot</span>
            {"(s.n, h), s.rough);\n    "}
            <span className="c-key">return</span>
            {" (s.albedo * INV_PI + ndf * s.spec) * l.rgb * nl;\n}"}
          </code>
        </pre>
      </Lit>
    </div>
  );
}
