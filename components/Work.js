import WorkList from "./WorkList";
import { projects } from "../data/content";

export default function Work() {
  return (
    <div id="work">
      <div className="work-head theme-choc">
        <div className="wrapper work-head-inner">
          <div>
            <p className="eyebrow">01 · UI/UX work</p>
            <h2 className="display work-title">
              Selected <em>work.</em>
            </h2>
          </div>
        </div>
      </div>

      <WorkList projects={projects} />
    </div>
  );
}
