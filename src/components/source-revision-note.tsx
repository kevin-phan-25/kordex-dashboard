import { reviewedCoreSource } from "@/lib/product-evidence";

const reviewedCoreRevision = reviewedCoreSource.revision;
const reviewDate = reviewedCoreSource.checkedOn;
const statusSnapshotDate = reviewedCoreSource.statusRecordUpdatedOn;

export function SourceRevisionNote({ subject }: { subject: string }) {
  return (
    <aside className="source-revision-note" aria-label="Product source review">
      <b>Product source review</b>
      <p>
        This {subject} summary was checked against KORDEX core revision{" "}
        <a
          href={`https://github.com/kevin-phan-25/kordex/commit/${reviewedCoreRevision}`}
          target="_blank"
          rel="noreferrer"
        >
          <code>{reviewedCoreRevision.slice(0, 12)}</code>
        </a>{" "}
        on {reviewDate}. The core documentation links below follow the current <code>main</code>{" "}
        branch and may change. The linked public qualification record is dated {statusSnapshotDate};
        it reports M3 as incomplete with 0 of 22 accepted real-host rows.
      </p>
      <a
        className="source-revision-link"
        href={`https://github.com/kevin-phan-25/kordex/blob/${reviewedCoreRevision}/docs/public/product-status.json`}
        target="_blank"
        rel="noreferrer"
      >
        View the qualification snapshot at this revision
      </a>
    </aside>
  );
}
