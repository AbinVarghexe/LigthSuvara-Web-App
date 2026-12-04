import { createBrowserRouter } from "react-router";
import { Layout } from "../components/layout/Layout";
import { Login } from "../pages/auth/Login";
import { Dashboard } from "../pages/dashboard/Dashboard";
import { Events } from "../pages/events/Events";
import { EventDetail } from "../pages/events/EventDetail";
import { EventForm } from "../pages/events/EventForm";
import { Users } from "../pages/users/Users";
import { UserDetail } from "../pages/users/UserDetail";
import { Notifications } from "../pages/notifications/Notifications";
import { Reports } from "../pages/reports/Reports";
import { Settings } from "../pages/settings/Settings";
import { Programs } from "../pages/programs/Programs";
import { ProgramRegistrations } from "../pages/programs/ProgramRegistrations";
import { ProgramAnalytics } from "../pages/programs/ProgramAnalytics";
import { Questions } from "../pages/questions/Questions";
import { Animators } from "../pages/animators/Animators";
import { Marks } from "../pages/marks/Marks";
import { Messages } from "../pages/messages/Messages";
import { ProtectedRoute } from "../components/layout/ProtectedRoute";
import { NotAuthorized } from "../pages/auth/NotAuthorized";
import { PrivacyPolicy } from "../pages/legal/PrivacyPolicy";
import { LegalLayout } from "../components/layout/LegalLayout";
import TeacherManagementPage from "../pages/teachers/TeacherManagementPage";
import { Observers } from "../pages/observers/Observers";
import { ThemePrograms } from "../pages/theme/ThemePrograms";
import { Logs } from "../pages/logs/Logs";
import { PublicRegistration } from "../pages/public-registration/PublicRegistration";
import { AppControl } from "../pages/app-control/AppControl";
import { LiveVideo } from "../pages/live-video/LiveVideo";
import { VideoResources } from "../pages/video-resources/VideoResources";
import { Saints } from "../pages/saints/Saints";
import { Calendar } from "../pages/calendar/Calendar";
import { Catechism } from "../pages/catechism/Catechism";
import { WordOfLife } from "../pages/word-of-life/WordOfLife";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/not-authorized",
    Component: NotAuthorized,
  },
  {
    path: "/privacy-policy",
    Component: LegalLayout,
    children: [
      {
        index: true,
        Component: PrivacyPolicy,
      },
    ],
  },
  {
    path: "/",
    Component: ProtectedRoute,
    children: [
      {
        path: "/",
        Component: Layout,
        children: [
          { index: true, Component: Dashboard },
          { path: "events", Component: Events },
          { path: "events/approvals", Component: Events },
          { path: "events/approved", Component: Events },
          { path: "events/private", Component: Events },
          { path: "events/archives", Component: Events },
          { path: "events/new", Component: EventForm },
          { path: "events/:id", Component: EventDetail },
          { path: "events/:id/edit", Component: EventForm },
          { path: "users", Component: Users },
          { path: "users/:id", Component: UserDetail },
          { path: "programs", Component: Programs },
          { path: "program-registrations", Component: ProgramRegistrations },
          { path: "program-analytics", Component: ProgramAnalytics },
          { path: "questions", Component: Questions },
          { path: "animators", Component: Animators },
          { path: "marks", Component: Marks },
          { path: "messages", Component: Messages },
          { path: "notifications", Component: Notifications },
          { path: "reports", Component: Reports },
          { path: "settings", Component: Settings },
          { path: "teachers", Component: TeacherManagementPage },
          { path: "observers", Component: Observers },
          { path: "theme", Component: ThemePrograms },
          { path: "public-registration", Component: PublicRegistration },
          { path: "app-control", Component: AppControl },
          { path: "live-video", Component: LiveVideo },
          { path: "logs", Component: Logs },
          { path: "video-resources", Component: VideoResources },
          { path: "saints", Component: Saints },
          { path: "calendar", Component: Calendar },
          { path: "catechism", Component: Catechism },
          { path: "word-of-life", Component: WordOfLife },
        ],
      },
    ],
  },
]);
