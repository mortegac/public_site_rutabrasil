import QuickPlannerForm from './QuickPlannerForm';

export default function TripPlannerForm({ defaultOrigin }: { defaultOrigin?: string }) {
  return <QuickPlannerForm defaultOrigin={defaultOrigin} />;
}
