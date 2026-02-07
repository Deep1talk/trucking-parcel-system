
import VehicleDetailView from '@/components/vehicles/VehicleDetailView';

export default async function Page({ params }) {
    const { id } = await params;
    return <VehicleDetailView id={id} />;
}
