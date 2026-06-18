import { ArrowUpRight } from "lucide-react";

const awards = [
  ["Peng Scholarship — Second Prize", "彭氏奖学金二等奖"],
  ["Industrialized Architecture & Intelligent Construction — First Prize", "工业化建筑与智慧建造一等奖"],
];

const skills = ["SketchUp", "Photoshop", "AutoCAD", "V-Ray", "D5 Render", "Diagramming"];

export default function About() {
  return (
    <section className="page-shell pt-16">
      <div className="border-b border-black/20 pb-12">
        <p className="eyebrow">About / 关于</p>
        <h1 className="display-title mt-7">Yunxiang<br />Ceng</h1>
      </div>

      <div className="grid gap-8 border-b border-black/20 py-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
        <figure className="bg-neutral-100">
          <img
            className="h-full max-h-[780px] w-full object-cover object-top grayscale"
            src={`${import.meta.env.BASE_URL}images/profile/yunxiang-ceng.jpg`}
            alt="曾云翔 Yunxiang Ceng"
          />
        </figure>
        <div className="flex flex-col justify-between">
          <div>
            <p className="max-w-4xl text-4xl leading-[1.04] tracking-[-.055em] md:text-6xl">
              Architecture is not a fixed answer, but a way to locate each individual within a shared spatial order.
            </p>
            <div className="mt-10 max-w-3xl space-y-5 text-sm leading-7 text-black/60">
              <p>
                我在华南理工大学的学习从对建筑构造与秩序的理解开始，并逐渐转向建筑、城市与自然之间更广泛的关系。设计既需要理性的结构，也需要回应真实的人与场所。
              </p>
              <p>
                我的工作关注公共空间、城市更新、交通流线、建筑可视化与图解研究。相比追求孤立的形式，我更希望每个项目能够在复杂条件中建立清晰、可共享的空间逻辑。
              </p>
            </div>
          </div>
          <dl className="mt-12 border-t border-black/20 text-sm">
            {[
              ["Name", "曾云翔 / Yunxiang Ceng"],
              ["Education", "South China University of Technology / Landscape Architecture, B.Arch."],
              ["Focus", "Architecture, Urban Design, Spatial Visualization, Diagrammatic Research"],
              ["Email", "yunxiangceng1@gmail.com"],
            ].map(([key, value]) => (
              <div key={key} className="grid grid-cols-[90px_1fr] border-b border-black/20 py-4">
                <dt className="text-[9px] uppercase tracking-[.12em] text-black/40">{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-b border-black/20">
        <section className="max-w-4xl py-12">
          <p className="eyebrow">Awards / 获奖</p>
          <div className="mt-8 border-t border-black/20">
            {awards.map(([en, cn], index) => (
              <div key={en} className="grid grid-cols-[42px_1fr] border-b border-black/20 py-5">
                <span className="text-sm text-black/40">0{index + 1}</span>
                <div><p className="text-xl tracking-[-.03em]">{en}</p><p className="mt-1 text-xs text-black/50">{cn}</p></div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-10 border-b border-black/20 py-12 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="eyebrow">Skills / 技能</p>
          <div className="mt-7 flex flex-wrap gap-2">
            {skills.map((skill) => <span key={skill} className="border border-black/25 px-3 py-2 text-[10px] uppercase tracking-[.1em]">{skill}</span>)}
          </div>
        </div>
        <div className="lg:text-right">
          <p className="eyebrow">Contact / 联系</p>
          <a href="mailto:yunxiangceng1@gmail.com" className="mt-7 inline-flex items-center gap-2 text-2xl tracking-[-.04em] hover:opacity-45">
            yunxiangceng1@gmail.com <ArrowUpRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
