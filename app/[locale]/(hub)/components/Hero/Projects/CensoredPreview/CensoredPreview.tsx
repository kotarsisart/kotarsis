import { useI18n } from "@/data/I18nProvider";
import "./_censored-preview.scss";

const PREVIEW_KEY = "projects.censored.preview";

const REPORT_ID = "CX-2029-07-15";

const RESULTS = [
  { key: "compliance", value: "94%" },
  { key: "emotional", value: "-67%" },
  { key: "productivity", value: "+38%" },
  { key: "replacement", value: "83%" },
] as const;

/**
 * CensoredPreview
 *
 * Displays a localized confidential report
 * over the Censored project preview.
 */
export default function CensoredPreview() {
  const { t } = useI18n();

  return (
    <div className="censored-preview">
      {/* === CONFIDENTIAL STAMP === */}
      <span className="censored-preview__confidential">
        {t(`${PREVIEW_KEY}.confidential`)}
      </span>

      {/* === COMPLIANCE APPROVAL === */}
      <span className="censored-preview__approval">
        {t(`${PREVIEW_KEY}.complianceApproved`)}
      </span>

      {/* === REPORT === */}
      <div className="censored-preview__report">
        <div className="censored-preview__header">
          <span>
            {t(`${PREVIEW_KEY}.reportId`)}:{" "}
            <bdi dir="ltr">{REPORT_ID}</bdi>
          </span>

          <span>
            {t(`${PREVIEW_KEY}.status`)}
          </span>
        </div>

        <div className="censored-preview__body">
          {/* === SUMMARY === */}
          <div className="censored-preview__section">
            <span className="censored-preview__heading">
              {t(`${PREVIEW_KEY}.summary.title`)}
            </span>

            <p className="censored-preview__description">
              {t(`${PREVIEW_KEY}.summary.description`)}
            </p>
          </div>

          {/* === KEY RESULTS === */}
          <div className="censored-preview__section">
            <span className="censored-preview__heading">
              {t(`${PREVIEW_KEY}.results.title`)}
            </span>

            <ul className="censored-preview__results">
              {RESULTS.map(({ key, value }) => (
                <li key={key}>
                  {t(`${PREVIEW_KEY}.results.${key}`)}:{" "}
                  <bdi dir="ltr">{value}</bdi>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
