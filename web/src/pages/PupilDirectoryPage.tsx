import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Button, Card, PageHeader, Pill } from '../components/ui';
import { useStore } from '../data/store';
import { useI18n } from '../i18n';
import { buildPupilIntelligence, type PupilStatus } from '../intelligence';

const statusKeys = {
  insufficient: 'status_insufficient',
  needs_attention: 'status_needs_attention',
  improving: 'status_improving',
  strong: 'status_strong',
  making_progress: 'status_making_progress',
} as const;

const statusOrder: PupilStatus[] = ['needs_attention', 'improving', 'making_progress', 'strong', 'insufficient'];

const tones: Record<PupilStatus, 'forest' | 'tomato' | 'cobalt' | 'butter' | 'muted'> = {
  insufficient: 'muted',
  needs_attention: 'tomato',
  improving: 'cobalt',
  strong: 'forest',
  making_progress: 'butter',
};

export function PupilDirectoryPage() {
  const { state } = useStore();
  const { t, tn } = useI18n();
  const [query, setQuery] = useState('');
  const [classId, setClassId] = useState('all');
  const [status, setStatus] = useState<PupilStatus | 'all'>('all');
  const rows = useMemo(() => state.pupils
    .filter((pupil) => classId === 'all' || pupil.classId === classId)
    .filter((pupil) => pupil.displayName.toLowerCase().includes(query.trim().toLowerCase()))
    .map((pupil) => ({ pupil, profile: buildPupilIntelligence(state, pupil.id) }))
    .filter((row) => row.profile), [state, query, classId]);
  const counts = useMemo(() => {
    const result: Record<PupilStatus, number> = { insufficient: 0, needs_attention: 0, improving: 0, strong: 0, making_progress: 0 };
    rows.forEach((row) => { result[row.profile!.status] += 1; });
    return result;
  }, [rows]);
  const visible = status === 'all' ? rows : rows.filter((row) => row.profile!.status === status);

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow={t('pupil_directory')}
        title={t('pupil_directory')}
        subtitle={t('pupil_directory_subtitle')}
        actions={<Link to="/followups"><Button variant="secondary"><Icon name="check" size={16} /> {t('open_followups')}</Button></Link>}
      />
      <Card className="directory-card">
        <div className="directory-toolbar">
          <label className="field"><span className="field-label">{t('search')}</span><input className="input" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('pupil_name_placeholder')} /></label>
          <label className="field"><span className="field-label">{t('class_label')}</span><select className="input" value={classId} onChange={(event) => setClassId(event.target.value)}><option value="all">{t('view_all')}</option>{state.classes.map((classroom) => <option key={classroom.id} value={classroom.id}>{classroom.gradeLevel} {classroom.sectionLabel}</option>)}</select></label>
        </div>
        <div className="status-filter" role="group" aria-label={t('pupil_directory')}>
          <button type="button" className={status === 'all' ? 'active' : ''} aria-pressed={status === 'all'} onClick={() => setStatus('all')}>{t('view_all')} <strong>{rows.length}</strong></button>
          {statusOrder.filter((key) => counts[key] > 0).map((key) => (
            <button key={key} type="button" className={status === key ? 'active' : ''} aria-pressed={status === key} onClick={() => setStatus(key)}>
              {t(statusKeys[key])} <strong>{counts[key]}</strong>
            </button>
          ))}
        </div>
      </Card>
      <div className="pupil-grid">
        {visible.map(({ pupil, profile }) => {
          const classroom = state.classes.find((item) => item.id === pupil.classId);
          return (
            <Link to={`/pupils/${pupil.id}`} className="pupil-card" key={pupil.id}>
              <div className="pupil-card-head">
                <span className="avatar avatar-lg">{pupil.displayName.slice(0, 1)}</span>
                <Pill tone={tones[profile!.status]}>{t(statusKeys[profile!.status])}</Pill>
              </div>
              <div className="pupil-card-main">
                <strong>{pupil.displayName}</strong>
                <small>{classroom?.gradeLevel} {classroom?.sectionLabel} · {pupil.localPupilCode}</small>
              </div>
              <div className="pupil-meters">
                <div>
                  <span>{t('attendance_rate')}</span>
                  <span className="meter" aria-hidden="true"><span style={{ width: `${profile!.attendance.rate}%` }} /></span>
                  <strong>{profile!.attendance.rate}%</strong>
                </div>
                <div>
                  <span>{t('assessment_average')}</span>
                  <span className="meter" aria-hidden="true"><span style={{ width: `${Math.min(100, Math.round(profile!.assessments.average || 0))}%` }} /></span>
                  <strong>{profile!.assessments.average ? `${Math.round(profile!.assessments.average)}%` : '—'}</strong>
                </div>
              </div>
              <div className="pupil-card-foot">
                <small>{tn('assessment_count', profile!.assessments.count)} · {t(`confidence_${profile!.confidence}` as never)}</small>
                <Icon name="arrow" size={16} />
              </div>
            </Link>
          );
        })}
      </div>
      {visible.length === 0 && <Card><p className="muted">{t('empty_generic')}</p></Card>}
    </div>
  );
}
