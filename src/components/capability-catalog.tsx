import type { CatalogGroup } from "@/lib/product-catalog";

export function CapabilityCatalog({ groups }: { groups: CatalogGroup[] }) {
  return (
    <div className="catalog-groups">
      {groups.map((group, groupIndex) => (
        <section className="catalog-group" key={group.title}>
          <div className="catalog-group-heading">
            <span className="catalog-group-index">0{groupIndex + 1}</span>
            <div>
              <h2>{group.title}</h2>
              <p>{group.context}</p>
            </div>
          </div>
          <div className="catalog-entries">
            {group.entries.map((entry) => (
              <article className="catalog-entry" key={entry.name}>
                <div className="catalog-entry-heading">
                  <h3>{entry.name}</h3>
                  <span
                    className={`catalog-status ${entry.status.toLowerCase().replaceAll(" ", "-")}`}
                  >
                    <span aria-hidden="true" />
                    {entry.status}
                  </span>
                </div>
                <p>{entry.detail}</p>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
