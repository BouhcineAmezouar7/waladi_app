import { InstitutionDetails } from "@/components/dashboard/admin/InstitutionPages";
export default async function Page({ params }: {
    params: Promise<{
        id: string;
    }>;
}) { const { id } = await params; return <InstitutionDetails id={id} kind="applications"/>; }
