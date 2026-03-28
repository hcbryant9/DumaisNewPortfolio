import Layout from "../components/Layout";
import { Link } from "react-router-dom";

export default function Cv() {
  return (
    <Layout>
      <div
        className="cv-page"
        style={{
          maxWidth: "800px",
          padding: "2rem",
          fontFamily: '"Courier Prime", monospace',
          lineHeight: 1.6,
        }}
      >
        <section
          className="bio"
          style={{
            marginBottom: "2rem",
            fontSize: "0.95rem",
          }}
        >
          <div>Currently lives and works in Richmond, Virginia</div>
        </section>

        <section
          className="statement"
          style={{
            marginBottom: "2rem",
            fontSize: "0.95rem",
          }}
        >
          <div
            style={{
              fontWeight: "bold",
              marginBottom: "0.5rem",
              textDecoration: "underline",
            }}
          >
            Artist Statement
          </div>
          <p>
            My work explores the topics of obscurity by visually researching the
            impact objects have on self-image and memory. I am fascinated by how
            our possessions shape our perceptions of life — through trinkets,
            momentos, worn-out clothing, family heirlooms, hankerchiefs — and
            how they are more than objects. These objects hold memories, ideas,
            and become an extension of oneself, becoming mirrors of identity.
            Objects and memories will transform over time, casting a patina of
            misremembering while the memory gradually fades and the object wears.
          </p>
        </section>

        <section
          className="education"
          style={{
            marginBottom: "2rem",
            fontSize: "0.95rem",
          }}
        >
          <div
            style={{
              fontWeight: "bold",
              marginBottom: "0.5rem",
              textDecoration: "underline",
            }}
          >
            Education
          </div>
          <p>
            2025 — BFA Painting and Printmaking, Virginia Commonwealth
            University, Richmond, VA
          </p>
        </section>

        <section
          className="exhibitions"
          style={{
            marginBottom: "2rem",
            fontSize: "0.95rem",
          }}
        >
          <div
            style={{
              fontWeight: "bold",
              marginBottom: "0.5rem",
              textDecoration: "underline",
            }}
          >
            Exhibitions
          </div>
          <p>
            2025 — Painting and Printmaking Spring Salon Show, Richmond, VA
            <br />
            2025 — Chat, Is this Real?, The Anderson Gallery, Richmond, VA
            [upcoming]
            <br />
            2025 — All you can eat buffet, Murray M. Depillars Gallery,
            Richmond, VA
            <br />
            2025 — Painting and Printmaking Spring Salon Show, Richmond, VA
          </p>
        </section>

        
      </div>
    </Layout>
  );
}