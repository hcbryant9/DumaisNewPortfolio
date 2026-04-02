import { useEffect, useMemo, useState } from "react";
import Layout from "../components/Layout";
import { fetchPublishedCvEntries } from "../lib/cv";

function renderEntry(entry) {
  if (entry.year) {
    return `${entry.year} — ${entry.body}`;
  }
  return entry.body;
}

export default function Cv() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadCv() {
      try {
        setLoading(true);
        setErrorMessage("");
        const rows = await fetchPublishedCvEntries();

        if (!isMounted) return;
        setEntries(rows);
      } catch (error) {
        console.error("Failed to load CV entries:", error);
        if (!isMounted) return;
        setErrorMessage(error.message || "Failed to load CV.");
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadCv();

    return () => {
      isMounted = false;
    };
  }, []);

  const grouped = useMemo(() => {
    return {
      bio: entries.filter((entry) => entry.section === "bio"),
      statement: entries.filter((entry) => entry.section === "statement"),
      education: entries.filter((entry) => entry.section === "education"),
      exhibitions: entries.filter((entry) => entry.section === "exhibitions"),
    };
  }, [entries]);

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
        {loading && <p>Loading CV...</p>}
        {!loading && errorMessage && <p>{errorMessage}</p>}

        {!loading && !errorMessage && (
          <>
            {grouped.bio.length > 0 && (
              <section
                className="bio"
                style={{ marginBottom: "2rem", fontSize: "0.95rem" }}
              >
                {grouped.bio.map((entry) => (
                  <div key={entry.id}>{entry.body}</div>
                ))}
              </section>
            )}

            {grouped.statement.length > 0 && (
              <section
                className="statement"
                style={{ marginBottom: "2rem", fontSize: "0.95rem" }}
              >
                <div
                  style={{
                    fontWeight: "bold",
                    marginBottom: "0.5rem",
                    textDecoration: "underline",
                  }}
                >
                  {grouped.statement[0].title || "Artist Statement"}
                </div>

                {grouped.statement.map((entry) => (
                  <p key={entry.id}>{entry.body}</p>
                ))}
              </section>
            )}

            {grouped.education.length > 0 && (
              <section
                className="education"
                style={{ marginBottom: "2rem", fontSize: "0.95rem" }}
              >
                <div
                  style={{
                    fontWeight: "bold",
                    marginBottom: "0.5rem",
                    textDecoration: "underline",
                  }}
                >
                  {grouped.education[0].title || "Education"}
                </div>

                {grouped.education.map((entry) => (
                  <p key={entry.id}>{renderEntry(entry)}</p>
                ))}
              </section>
            )}

            {grouped.exhibitions.length > 0 && (
              <section
                className="exhibitions"
                style={{ marginBottom: "2rem", fontSize: "0.95rem" }}
              >
                <div
                  style={{
                    fontWeight: "bold",
                    marginBottom: "0.5rem",
                    textDecoration: "underline",
                  }}
                >
                  {grouped.exhibitions[0].title || "Exhibitions"}
                </div>

                {grouped.exhibitions.map((entry) => (
                  <p key={entry.id}>{renderEntry(entry)}</p>
                ))}
              </section>
            )}
          </>
        )}
      </div>
    </Layout>
  );
}