'use client';

import { PortalData, Language } from '@/types';
import DocumentHeader from '@/components/shared/DocumentHeader';
import { CheckCircle2, Clock, RefreshCw, FileText } from 'lucide-react';

interface PortalPreviewProps {
  data: PortalData;
  language: Language;
}

const fileStatusConfig = {
  delivered: { label: 'Delivered', icon: <CheckCircle2 size={14} />, cls: 'file-delivered' },
  pending: { label: 'Pending', icon: <Clock size={14} />, cls: 'file-pending' },
  revision: { label: 'Under Revision', icon: <RefreshCw size={14} />, cls: 'file-revision' },
};

export default function PortalPreview({ data, language }: PortalPreviewProps) {
  const progress = Math.min(Math.max(data.progressPercentage || 0, 0), 100);

  return (
    <div id="portal-preview" className="document-preview portal-preview">
      <DocumentHeader title="CLIENT PORTAL" subtitle={data.projectName} />
      <div className="doc-divider-gold" />

      {/* Client Info */}
      <div className="portal-client-row">
        <div className="portal-client-info">
          <div className="portal-client-avatar">{(data.clientName || 'C')[0].toUpperCase()}</div>
          <div>
            <div className="portal-client-name" contentEditable suppressContentEditableWarning>{data.clientName || 'Client Name'}</div>
            <div className="portal-project-name" contentEditable suppressContentEditableWarning>{data.projectName || 'Project Name'}</div>
          </div>
        </div>
        <div className="portal-progress-badge">{progress}% Complete</div>
      </div>

      {/* Progress Bar */}
      <div className="portal-progress-section">
        <div className="portal-progress-label">
          <span>Project Progress</span>
          <span className="portal-progress-pct">{progress}%</span>
        </div>
        <div className="portal-progress-track">
          <div className="portal-progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Timeline */}
      {data.timeline.length > 0 && (
        <div className="portal-section">
          <div className="portal-section-title">📅 Project Timeline</div>
          <div className="portal-timeline">
            {data.timeline.map((ms, idx) => (
              <div key={ms.id} className={`portal-milestone ${ms.done ? 'done' : ''}`}>
                <div className="milestone-dot" />
                <div className="milestone-body">
                  <div className="milestone-label" contentEditable suppressContentEditableWarning>{ms.label || `Milestone ${idx + 1}`}</div>
                  <div className="milestone-date" contentEditable suppressContentEditableWarning>{ms.date ? new Date(ms.date).toLocaleDateString('en-IN') : '—'}</div>
                </div>
                <div className={`milestone-status ${ms.done ? 'status-done' : 'status-pending'}`}>
                  {ms.done ? '✓ Done' : 'Upcoming'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Files */}
      {data.files.length > 0 && (
        <div className="portal-section">
          <div className="portal-section-title">📁 Deliverables</div>
          <div className="portal-files">
            {data.files.map((file) => {
              const cfg = fileStatusConfig[file.status];
              return (
                <div key={file.id} className="portal-file-row">
                  <FileText size={16} className="file-icon" />
                  <span className="file-name" contentEditable suppressContentEditableWarning>{file.name || 'Untitled File'}</span>
                  <span className={`file-status-badge ${cfg.cls}`}>
                    {cfg.icon}
                    {cfg.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Notes */}
      {data.notes && (
        <div className="portal-section">
          <div className="portal-section-title">📝 Notes</div>
          <div className="portal-notes" contentEditable suppressContentEditableWarning>
            {data.notes}
          </div>
        </div>
      )}

      {/* Contact */}
      {data.contactDetails && (
        <div className="portal-contact">
          <span>Need help? </span>
          <span contentEditable suppressContentEditableWarning>{data.contactDetails}</span>
        </div>
      )}

      <div className="doc-footer">
        <span>TechyBoy</span>
        <span>AMMAR SHAIKH</span>
        <span>{new Date().toLocaleDateString('en-IN')}</span>
      </div>
    </div>
  );
}
