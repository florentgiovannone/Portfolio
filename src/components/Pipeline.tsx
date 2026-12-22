import { pipelineStages } from "../data/site";
import Reveal from "./Reveal";

type PipelineProps = {
  parallax?: boolean;
};

function Pipeline({ parallax = false }: PipelineProps) {
  return (
    <div
      className={parallax ? "pipeline pipeline-parallax" : "pipeline"}
      aria-label="Deployment pipeline: Build, Test, Deploy, Live in venue"
    >
      <p className="pipeline-kicker">Deployment path</p>
      <ol className="pipeline-stages">
        {pipelineStages.map((stage, index) => (
          <Reveal as="li" key={stage.id} className="pipeline-stage">
            <span className="pipeline-index">0{index + 1}</span>
            <span className="pipeline-label">{stage.label}</span>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

export default Pipeline;
