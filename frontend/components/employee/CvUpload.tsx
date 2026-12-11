"use client";

import { useState } from "react";
import { removeCv, uploadCv } from "@/actions/employee";
import Icon from "../shared/Icon";
import { ConfirmButton } from "../shared/PortalNav";
import { Notice, Submit, useForm } from "../shared/form-kit";
import { formatDate } from "@/lib/format";
import type { CvInfo } from "@/lib/data/employees";

/** "245 KB", "1.2 MB" */
function fileSize(bytes: number) {
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

/* The employee's CV: the current file (open, remove) and a picker to upload or replace it. */
export default function CvUpload({ cv }: { cv: CvInfo | null }) {
  const { state, formAction, pending } = useForm(uploadCv);
  const [chosen, setChosen] = useState("");

  return (
    <div className="cv-box">
      {cv ? (
        <div className="cv-file">
          <span className="cv-file-icon"><Icon name="doc" /></span>
          <div className="cv-file-text">
            <strong title={cv.name}>{cv.name}</strong>
            <span>{fileSize(cv.size)} · uploaded {formatDate(cv.uploaded_at)}</span>
          </div>
          <div className="cv-file-actions">
            <a href="/api/cv" target="_blank" rel="noopener" className="btn btn-primary btn-sm">View CV</a>
            <form action={removeCv}>
              <ConfirmButton message="Remove your CV? Our team will no longer be able to see it." className="btn btn-ghost btn-sm">Remove</ConfirmButton>
            </form>
          </div>
        </div>
      ) : (
        <p className="cv-empty"><Icon name="doc" />No CV yet. Upload one so our team can put you forward for jobs.</p>
      )}

      <form action={formAction} className="ap-form cv-form" onSubmit={() => setChosen("")}>
        <Notice state={state} />
        <label className="cv-pick">
          <input
            type="file" name="cv" required
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={(e) => setChosen(e.target.files?.[0]?.name ?? "")}
          />
          <span className="cv-pick-text">
            <strong>{chosen || (cv ? "Choose a new file to replace your CV" : "Choose your CV file")}</strong>
            <small>PDF or Word (.pdf, .doc, .docx), up to 5 MB</small>
          </span>
        </label>
        <Submit pending={pending} className="btn btn-primary btn-sm">{cv ? "Replace CV" : "Upload CV"}</Submit>
      </form>
    </div>
  );
}
