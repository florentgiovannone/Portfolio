import Pipeline from "./Pipeline";

function PipelineSection() {
  return (
    <section className="section showcase pipeline-section" id="pipeline">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Deployment</p>
          <h2>Build to live venue.</h2>
          <p>Each step is part of getting software into live operations.</p>
        </div>
        <Pipeline />
      </div>
    </section>
  );
}

export default PipelineSection;
