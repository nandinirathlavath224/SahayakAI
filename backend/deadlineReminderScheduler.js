const pool = require("./config/db");

const CHECK_INTERVAL = 6 * 60 * 60 * 1000; // Every 6 hours

async function generateDeadlineReminders() {
  try {
    console.log("Checking upcoming application deadlines...");

    const reminderDays = [7, 1];

    for (const days of reminderDays) {
      const title =
        days === 7
          ? "Application Deadline in 7 Days"
          : "Urgent: Application Deadline Tomorrow";

      const message =
        days === 7
          ? "Your application deadline is 7 days away. Please complete any pending requirements."
          : "Your application deadline is tomorrow. Please complete your application requirements immediately.";

      const result = await pool.query(
        `INSERT INTO notifications (
           user_id,
           application_id,
           notification_type,
           title,
           message
         )
         SELECT
           a.user_id,
           a.id,
           'deadline_reminder',
           $1,
           $2
         FROM applications a
         WHERE a.application_deadline =
           ((CURRENT_TIMESTAMP AT TIME ZONE 'Asia/Kolkata')::date + $3::integer)
         ON CONFLICT (application_id, title, message)
         WHERE notification_type = 'deadline_reminder'
           AND application_id IS NOT NULL
         DO NOTHING`,
        [title, message, days]
      );

      console.log(
        `${days}-day reminders created: ${result.rowCount}`
      );
    }
  } catch (error) {
    console.error(
      "Deadline reminder scheduler error:",
      error.message
    );
  }
}

function startDeadlineReminderScheduler() {
  // Check immediately when the backend starts.
  generateDeadlineReminders();

  // Repeat every 6 hours.
  setInterval(generateDeadlineReminders, CHECK_INTERVAL);

  console.log("Deadline reminder scheduler started.");
}

module.exports = {
  startDeadlineReminderScheduler
};