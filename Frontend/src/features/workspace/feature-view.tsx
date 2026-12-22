"use client";
import type { Session } from "../auth/domain";
import { navigation, type Section } from "./navigation";
import Overview from "../overview/overview";
import Users from "../users/users";
import Organization from "../organization/organization";
import Recruiters from "../recruiters/recruiters";
import Progress from "../progress/progress";

export default function FeatureView({ session, section, navigate }: {
  session: Session; section: Section; navigate: (s: Section) => void;
}) {
  if (!navigation[session.role].includes(section)) return <p>Access denied.</p>;
  switch (section) {
    case "overview": return <Overview session={session} navigate={navigate}/>;
    case "users": return <Users session={session}/>;
    case "stores": return <Organization session={session}/>;
    case "recruiters": return <Recruiters session={session} navigate={navigate}/>;
    case "progress": return <Progress session={session}/>;
  }
}