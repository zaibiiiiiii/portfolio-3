import controlScreen01 from '../Assets/novus-control-screen-01.webp';
import controlScreen02 from '../Assets/novus-control-screen-02.webp';
import controlScreen03 from '../Assets/novus-control-screen-03.webp';
import controlScreen04 from '../Assets/novus-control-screen-04.webp';
import controlScreen05 from '../Assets/novus-control-screen-05.webp';
import controlScreen06 from '../Assets/novus-control-screen-06.webp';
import controlScreen07 from '../Assets/novus-control-screen-07.webp';
import controlScreen08 from '../Assets/novus-control-screen-08.webp';
import controlScreen09 from '../Assets/novus-control-screen-09.webp';
import controlScreen10 from '../Assets/novus-control-screen-10.webp';
import controlScreen11 from '../Assets/novus-control-screen-11.webp';
import controlScreen12 from '../Assets/novus-control-screen-12.webp';
import controlScreen13 from '../Assets/novus-control-screen-13.webp';
import controlScreen14 from '../Assets/novus-control-screen-14.webp';
import controlScreen15 from '../Assets/novus-control-screen-15.webp';
import controlScreen16 from '../Assets/novus-control-screen-16.webp';
import controlScreen17 from '../Assets/novus-control-screen-17.webp';
import proPatrol from '../Assets/novus-pro-patrol.webp';
import proReporting from '../Assets/novus-pro-reporting.webp';
import rayanLogo from '../Assets/assets rayyan instructor/rayan_driving_instructor_logo.webp';
import rayanProfile from '../Assets/rayan-profile.webp';
import rayanLessons from '../Assets/rayan-lessons.webp';
import rayanReschedule from '../Assets/rayan-reschedule.webp';
import rayanRequests from '../Assets/rayan-requests.webp';
import rayanStatus from '../Assets/rayan-status.webp';
import rayanBooking from '../Assets/rayan-booking.webp';
import controlThumb01 from '../Assets/thumbs/novus-control-screen-01.webp';
import controlThumb02 from '../Assets/thumbs/novus-control-screen-02.webp';
import controlThumb03 from '../Assets/thumbs/novus-control-screen-03.webp';
import controlThumb04 from '../Assets/thumbs/novus-control-screen-04.webp';
import controlThumb05 from '../Assets/thumbs/novus-control-screen-05.webp';
import controlThumb06 from '../Assets/thumbs/novus-control-screen-06.webp';
import controlThumb07 from '../Assets/thumbs/novus-control-screen-07.webp';
import controlThumb08 from '../Assets/thumbs/novus-control-screen-08.webp';
import controlThumb09 from '../Assets/thumbs/novus-control-screen-09.webp';
import controlThumb10 from '../Assets/thumbs/novus-control-screen-10.webp';
import controlThumb11 from '../Assets/thumbs/novus-control-screen-11.webp';
import controlThumb12 from '../Assets/thumbs/novus-control-screen-12.webp';
import controlThumb13 from '../Assets/thumbs/novus-control-screen-13.webp';
import controlThumb14 from '../Assets/thumbs/novus-control-screen-14.webp';
import controlThumb15 from '../Assets/thumbs/novus-control-screen-15.webp';
import controlThumb16 from '../Assets/thumbs/novus-control-screen-16.webp';
import controlThumb17 from '../Assets/thumbs/novus-control-screen-17.webp';
import proPatrolThumb from '../Assets/thumbs/novus-pro-patrol.webp';
import proReportingThumb from '../Assets/thumbs/novus-pro-reporting.webp';
import rayanProfileThumb from '../Assets/thumbs/rayan-profile.webp';
import rayanLessonsThumb from '../Assets/thumbs/rayan-lessons.webp';
import rayanRescheduleThumb from '../Assets/thumbs/rayan-reschedule.webp';
import rayanRequestsThumb from '../Assets/thumbs/rayan-requests.webp';
import rayanStatusThumb from '../Assets/thumbs/rayan-status.webp';
import rayanBookingThumb from '../Assets/thumbs/rayan-booking.webp';

export const imageMap = {
  control: [
    controlScreen01,
    controlScreen02,
    controlScreen03,
    controlScreen04,
    controlScreen05,
    controlScreen06,
    controlScreen07,
    controlScreen08,
    controlScreen09,
    controlScreen10,
    controlScreen11,
    controlScreen12,
    controlScreen13,
    controlScreen14,
    controlScreen15,
    controlScreen16,
    controlScreen17,
  ],
  pro: [proPatrol, proReporting],
  rayan: [rayanProfile, rayanLessons, rayanReschedule, rayanRequests, rayanStatus, rayanBooking],
};

export const thumbMap = {
  control: [
    controlThumb01,
    controlThumb02,
    controlThumb03,
    controlThumb04,
    controlThumb05,
    controlThumb06,
    controlThumb07,
    controlThumb08,
    controlThumb09,
    controlThumb10,
    controlThumb11,
    controlThumb12,
    controlThumb13,
    controlThumb14,
    controlThumb15,
    controlThumb16,
    controlThumb17,
  ],
  pro: [proPatrolThumb, proReportingThumb],
  rayan: [
    rayanProfileThumb,
    rayanLessonsThumb,
    rayanRescheduleThumb,
    rayanRequestsThumb,
    rayanStatusThumb,
    rayanBookingThumb,
  ],
};

export const logoMap = {
  rayan: rayanLogo,
};

export const ExternalIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

export const CapabilityIcon = ({ type }) => {
  const icons = {
    overview: <><rect x="3" y="3" width="8" height="8" rx="2" /><rect x="13" y="3" width="8" height="5" rx="2" /><rect x="13" y="10" width="8" height="11" rx="2" /><rect x="3" y="13" width="8" height="8" rx="2" /></>,
    patrol: <><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M8 18h3a3 3 0 0 0 3-3V9a3 3 0 0 1 3-3" /></>,
    response: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="M12 8v4m0 4h.01" /></>,
    checkpoint: <><path d="M4 4h5v5H4zM15 4h5v5h-5zM4 15h5v5H4z" /><path d="M15 15h2v2h-2zm4 0v5m-4-1h2m2-4h1" /></>,
    positioning: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    wearable: <><rect x="7" y="5" width="10" height="14" rx="3" /><path d="m9 2-1 3m7-3 1 3m-7 14 1 3m7-3 1 3M10 12h4" /></>,
    camera: <><path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4c-1.1 0-2-.9-2-2V9a2 2 0 0 1 2-2Z" /><circle cx="12" cy="13" r="3" /></>,
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[type] || icons.overview}
    </svg>
  );
};
