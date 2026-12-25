import StatCard from "@/components/StatCard";
import DashboardSection from "@/components/DashboardSection";
import { Ship, Navigation, AlertTriangle } from "lucide-react";
import { Package,Bell } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import api from "@/services/api";

export default function Dashboard() {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchShipments() {
      try {
        const response = await api.get("/shipments");
        setShipments(response.data.shipments);
      } catch(error) {
        setError(true);
        console.error("Failed to fetch shipments: ", error);
        toast.error("Failed to fetch Shipments");
      } finally {
        setLoading(false);
      }
    }
    fetchShipments();
  },[]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard Overview</h1>

        <p className="mt-2 text-foreground/75">
          Monitor your maritime shipments and route safety.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatCard title="Total Shipments" value={loading || error ? "-" : shipments.length} icon={Ship} />
        <StatCard title="Active Routes" value="-" icon={Navigation} />
        <StatCard title="Risk Alerts" value="-" icon={AlertTriangle} />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <DashboardSection 
        title="Recent Shipments"
        message={
          loading ? "Loading Shipments" : error ? "Failed to load shipments" : "No shipments yet"
        }
        icon={Package}
        >
          {shipments.length > 0 && (
            <div className="space-y-3">
              {shipments.slice(0,3).map((shipment) => (
                <div
                key={shipment.id}
                className="flex items-center gap-3 rounded-lg boder p-3 transition hover:bg-gray-800 hover:text-white hover:dark:bg-white hover:dark:text-black hover:scale-105">
                  <Ship className="h-5 w-5 text-muted foreground" />
                  <div>
                    <p className="font-medium">
                      {shipment.origin} → {shipment.destination}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Shipment #{shipment.id}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </DashboardSection>
        <DashboardSection 
        title="Recent Alerts"
        message="No alerts yet"
        icon={Bell}
        />
      </div>
    </div>
  );
}