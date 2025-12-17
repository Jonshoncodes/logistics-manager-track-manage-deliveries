import { PublicHeader } from "@/components/public-header";
import { PublicFooter } from "@/components/public-footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Image, Ship, Package, Plane, Truck, Warehouse } from "lucide-react";
import { useState } from "react";

// Define the gallery item type
type GalleryItem = {
  id: number;
  category: string;
  title: string;
  description: string;
  image: string;
  detailedDescription: string;
};

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const categories = [
    { id: "all", label: "All", icon: Image },
    { id: "air", label: "Air Freight", icon: Plane },
    { id: "ocean", label: "Ocean Freight", icon: Ship },
    { id: "ground", label: "Ground Transport", icon: Truck },
    { id: "warehouse", label: "Warehousing", icon: Warehouse },
    { id: "packaging", label: "Packaging", icon: Package }
  ];

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      category: "air",
      title: "Air Cargo Operations",
      description: "International air freight services",
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=600&fit=crop",
      detailedDescription: `Our Air Cargo Operations provide fast, reliable international shipping solutions for time-sensitive deliveries.

**How Air Freight Works:**

**Step 1: Booking & Documentation**
Your shipment begins with booking and preparing necessary air waybills, customs declarations, and security documentation. Our team ensures all paperwork meets international aviation standards.

**Step 2: Cargo Acceptance & Screening**
Shipments undergo mandatory security screening and are accepted at our cargo terminals. We comply with TSA and IATA regulations for safe air transport.

**Step 3: Loading & Departure**
Cargo is carefully loaded into aircraft using specialized equipment. We optimize load distribution for safety and efficiency, with departures scheduled across global routes.

**Step 4: In-Flight Transit**
Your shipment travels at high altitude with real-time tracking available. We coordinate with airlines worldwide to ensure smooth connections and minimal delays.

**Step 5: Arrival & Customs Clearance**
Upon landing, cargo is unloaded and processed through customs. Our agents expedite clearance to minimize ground time.

**Step 6: Final Delivery**
After customs release, shipments are transferred to local delivery networks or made available for pickup at designated facilities.`
    },
    {
      id: 2,
      category: "ocean",
      title: "Container Shipping",
      description: "Global ocean freight solutions",
      image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&h=600&fit=crop",
      detailedDescription: `Container Shipping is the backbone of global trade, offering cost-effective solutions for large-volume international shipments.

**The Container Shipping Process:**

**Step 1: Container Selection & Booking**
Choose from 20ft, 40ft, or specialized containers (refrigerated, open-top, flat-rack). We book space on vessels operating on major trade routes worldwide.

**Step 2: Cargo Loading (Stuffing)**
Your goods are carefully loaded into containers at our facilities or your location. We ensure proper weight distribution and securing to prevent damage during transit.

**Step 3: Port Transfer & Documentation**
Containers are transported to the departure port where they undergo customs export processing. All shipping documents, bills of lading, and manifests are prepared.

**Step 4: Vessel Loading**
Containers are loaded onto ocean vessels using massive gantry cranes. Ships are carefully loaded to maintain stability and balance during the voyage.

**Step 5: Ocean Transit**
Your cargo crosses international waters following established shipping lanes. We provide GPS tracking and regular status updates throughout the 2-6 week journey.

**Step 6: Port Arrival & Unloading**
Vessels arrive at destination ports where containers are unloaded and stored in port yards awaiting customs clearance.

**Step 7: Customs & Delivery**
After import clearance, containers are delivered to your facility or our warehouse for unpacking (destuffing) and final distribution.`
    },
    {
      id: 3,
      category: "ground",
      title: "Fleet Transportation",
      description: "Reliable ground delivery services",
      image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&h=600&fit=crop",
      detailedDescription: `Our Fleet Transportation service provides flexible, reliable ground shipping across regional and national networks.

**Ground Transport Process:**

**Step 1: Shipment Pickup**
Our professional drivers arrive at your location with appropriate vehicles (box trucks, flatbeds, or specialized trailers) to collect your cargo.

**Step 2: Loading & Inspection**
Freight is carefully loaded using lift gates, pallet jacks, or forklifts. Drivers inspect cargo condition and secure loads according to DOT regulations.

**Step 3: Route Optimization**
Our dispatch system calculates optimal routes considering distance, traffic, delivery windows, and fuel efficiency to ensure timely delivery.

**Step 4: Transit & Tracking**
Shipments move through our network with GPS tracking available 24/7. Real-time updates keep you informed of your cargo's location and estimated arrival.

**Step 5: Cross-Docking (if needed)**
For long-distance shipments, cargo may transfer through our cross-dock facilities where it's consolidated with other freight heading the same direction.

**Step 6: Final Mile Delivery**
Drivers deliver to your destination with scheduled appointments. We offer various delivery options including liftgate service, inside delivery, and unpacking.

**Step 7: Proof of Delivery**
Recipients sign for shipments, and you receive electronic proof of delivery with photos and timestamps for your records.`
    },
    {
      id: 4,
      category: "warehouse",
      title: "Modern Warehousing",
      description: "State-of-the-art storage facilities",
      image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&h=600&fit=crop",
      detailedDescription: `Our Modern Warehousing facilities offer secure, climate-controlled storage with advanced inventory management systems.

**Warehousing Services Process:**

**Step 1: Receiving & Inspection**
Incoming shipments are unloaded at our dock doors and inspected for damage. Each item is counted and verified against shipping documents.

**Step 2: Inventory Registration**
Products are entered into our Warehouse Management System (WMS) with unique SKU numbers, lot codes, and location assignments.

**Step 3: Put-Away & Storage**
Forklifts and order pickers transport goods to designated storage locations. We use vertical space efficiently with multi-level racking systems.

**Step 4: Inventory Management**
Our WMS tracks stock levels in real-time, monitors expiration dates, and uses FIFO/LIFO methods. You have 24/7 access to inventory reports via our online portal.

**Step 5: Order Fulfillment**
When orders arrive, warehouse staff pick items using handheld scanners for accuracy. Items are staged in dedicated packing areas.

**Step 6: Quality Control**
Orders undergo final inspection to verify accuracy. We check for damage and ensure items match order specifications before packing.

**Step 7: Packing & Shipping**
Products are professionally packed with appropriate materials. Labels and documentation are prepared for outbound carriers.

**Step 8: Distribution**
Completed orders are loaded onto delivery vehicles or transferred to shipping carriers for final delivery to end customers.`
    },
    {
      id: 5,
      category: "packaging",
      title: "Custom Packaging",
      description: "Professional packaging solutions",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop",
      detailedDescription: `Custom Packaging solutions protect your products during transit while enhancing brand presentation and meeting regulatory requirements.

**Packaging Process:**

**Step 1: Needs Assessment**
We analyze your product dimensions, weight, fragility, and shipping method to determine optimal packaging requirements.

**Step 2: Material Selection**
Choose from corrugated boxes, wooden crates, foam inserts, bubble wrap, stretch film, and specialty materials based on protection needs.

**Step 3: Custom Design (if needed)**
For branded packaging, our design team creates custom boxes with your logo and graphics. We provide prototypes for approval before production.

**Step 4: Protection Engineering**
Fragile items receive custom foam inserts, air cushions, or suspension packaging. We calculate cushioning thickness based on drop-test standards.

**Step 5: Product Preparation**
Items are cleaned, wrapped individually if needed, and positioned for optimal protection. Anti-static materials are used for electronics.

**Step 6: Box Assembly & Packing**
Packages are assembled with proper cushioning on all sides. We follow the "2-inch rule" ensuring adequate protection around all product edges.

**Step 7: Sealing & Reinforcement**
Boxes are sealed with pressure-sensitive tape (3-inch minimum overlap). Heavy shipments receive additional strapping or banding.

**Step 8: Labeling & Documentation**
Shipping labels, handling instructions, and hazmat placards (if required) are applied. Fragile stickers and orientation arrows guide handlers.

**Step 9: Quality Inspection**
Final inspection ensures packages meet ISTA standards for shipping durability. Random samples may undergo drop testing.`
    },
    {
      id: 6,
      category: "ocean",
      title: "Port Operations",
      description: "Efficient port handling services",
      image: "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=800&h=600&fit=crop",
      detailedDescription: `Port Operations coordinate the complex logistics of moving cargo between ships, storage, and inland transportation networks.

**Port Handling Process:**

**Step 1: Vessel Arrival & Berthing**
Ships arrive at designated berths where they're secured with mooring lines. Harbor pilots guide vessels safely to dock positions.

**Step 2: Discharge Planning**
Before unloading begins, bay plans are reviewed to determine the sequence of container removal. Priority cargo is identified for expedited handling.

**Step 3: Container Unloading**
Massive ship-to-shore cranes lift containers from vessels and place them on automated guided vehicles (AGVs) or truck chassis.

**Step 4: Yard Storage**
Containers are transported to the container yard where they're stacked using rubber-tired gantry cranes (RTGs). Storage location is recorded in the terminal operating system.

**Step 5: Customs Processing**
Import documentation is submitted to customs authorities. Containers may be selected for physical inspection based on risk assessment.

**Step 6: Delivery Coordination**
Once cleared, containers are positioned for pickup. Truckers receive gate appointments to collect containers and transport them to final destinations.

**Step 7: Export Processing (Outbound)**
For outgoing shipments, containers arrive at the port, undergo export customs clearance, and are stored in designated export yards.

**Step 8: Vessel Loading**
Export containers are loaded onto departing ships according to stowage plans that optimize vessel stability and next-port discharge efficiency.`
    },
    {
      id: 7,
      category: "air",
      title: "Express Air Service",
      description: "Time-critical air freight",
      image: "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=800&h=600&fit=crop",
      detailedDescription: `Express Air Service delivers urgent shipments with guaranteed next-day or same-day delivery options for time-critical cargo.

**Express Air Process:**

**Step 1: Urgent Booking**
Contact our 24/7 express desk for immediate booking. We secure space on the next available flight, often within hours of your call.

**Step 2: Rapid Pickup**
Express couriers collect your shipment with minimal lead time. For same-day service, pickup can occur within 2-4 hours of booking.

**Step 3: Expedited Processing**
Your cargo receives priority handling at our express facility. Documentation is prepared simultaneously while packages undergo security screening.

**Step 4: Direct Airport Transfer**
Shipments bypass standard consolidation and proceed directly to the airport. We maintain hot-shot relationships with airlines for priority space.

**Step 5: Priority Flight Boarding**
Express cargo is loaded last (first off principle) ensuring quick access upon arrival. We use passenger flights when cargo space is limited.

**Step 6: Destination Fast-Track**
Upon landing, express shipments are processed ahead of standard freight. Customs brokers expedite clearance with pre-filed documentation.

**Step 7: Immediate Delivery**
Dedicated delivery vehicles transport your shipment directly to the destination. No consolidation or warehouse stops—straight to your door.

**Step 8: Signature Confirmation**
Real-time delivery confirmation with photos and timestamps provides immediate proof of delivery for your critical shipment.`
    },
    {
      id: 8,
      category: "warehouse",
      title: "Inventory Management",
      description: "Advanced tracking systems",
      image: "https://images.unsplash.com/photo-1586528116493-a029325540fa?w=800&h=600&fit=crop",
      detailedDescription: `Advanced Inventory Management systems provide real-time visibility and control over your stock levels, locations, and movements.

**Inventory Management Process:**

**Step 1: System Integration**
Our WMS integrates with your ERP, e-commerce platform, or accounting software via API for seamless data synchronization.

**Step 2: Product Cataloging**
Each SKU is registered with detailed attributes: dimensions, weight, storage requirements, reorder points, and expiration dates (for perishables).

**Step 3: Barcode/RFID Tagging**
Products receive unique barcode or RFID labels enabling instant scanning and tracking throughout the warehouse.

**Step 4: Receiving & Put-Away**
Incoming inventory is scanned upon arrival, verified against purchase orders, and assigned optimal storage locations based on velocity and size.

**Step 5: Real-Time Tracking**
Every movement (receiving, put-away, picking, packing, shipping) is logged instantly. You access live inventory counts via secure web portal.

**Step 6: Cycle Counting**
Regular physical counts verify system accuracy. High-velocity items are counted more frequently using ABC analysis methodology.

**Step 7: Automated Alerts**
System generates alerts for low stock levels, approaching expiration dates, and slow-moving inventory requiring action.

**Step 8: Reporting & Analytics**
Access detailed reports on inventory turnover, carrying costs, stock accuracy, and order fulfillment performance for data-driven decisions.

**Step 9: Demand Forecasting**
Historical data analysis predicts future inventory needs, helping optimize stock levels and prevent stockouts or overstock situations.`
    },
    {
      id: 9,
      category: "ground",
      title: "Last Mile Delivery",
      description: "Door-to-door services",
      image: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800&h=600&fit=crop",
      detailedDescription: `Last Mile Delivery is the final step in the supply chain, bringing products from distribution centers directly to customers' doorsteps.

**Last Mile Process:**

**Step 1: Order Consolidation**
Orders are grouped by delivery zones and routes. Our routing software optimizes sequences to maximize efficiency and minimize delivery windows.

**Step 2: Driver Assignment**
Deliveries are assigned to drivers based on vehicle capacity, geographic expertise, and current location for optimal route coverage.

**Step 3: Vehicle Loading**
Packages are loaded in reverse delivery order (last stop loaded first) with fragile items secured separately. Drivers verify load accuracy.

**Step 4: Route Execution**
Drivers follow GPS-optimized routes with real-time traffic updates. The system recalculates routes dynamically to avoid delays.

**Step 5: Customer Communication**
Automated SMS/email notifications inform recipients of estimated arrival times. Some services offer real-time driver tracking.

**Step 6: Delivery Attempt**
Drivers locate the address, park safely, and transport packages to the door. Delivery photos document successful handoff.

**Step 7: Special Services**
We offer white-glove services including room-of-choice delivery, assembly, debris removal, and installation for complex products.

**Step 8: Failed Delivery Protocol**
If recipient is unavailable, drivers follow protocols: leave notice, attempt neighbor delivery (with permission), or return to facility for reattempt.

**Step 9: Proof of Delivery**
Electronic signature capture, photos, and GPS coordinates provide complete delivery verification accessible immediately after completion.

**Step 10: Returns Management**
If items need return, same drivers can collect packages during delivery routes, streamlining reverse logistics.`
    }
  ];

  const filteredItems = selectedCategory === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <div className="flex flex-col min-h-screen">
      <PublicHeader />
      
      {/* Hero Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-primary/5 via-background to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Badge variant="outline" className="px-4 py-1.5" data-testid="badge-gallery">
              <Image className="w-3 h-3 mr-2" />
              Our Work
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-bold" data-testid="text-gallery-title">
              Gallery
            </h1>
            <p className="text-lg text-muted-foreground">
              Explore our comprehensive logistics operations and global infrastructure across air, ocean, and ground transportation.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.id)}
                  className="gap-2"
                  data-testid={`filter-${category.id}`}
                >
                  <Icon className="w-4 h-4" />
                  {category.label}
                </Button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {filteredItems.map((item) => (
              <Card 
                key={item.id} 
                className="overflow-hidden group cursor-pointer hover:shadow-lg transition-all duration-300"
                onClick={() => setSelectedItem(item)}
                data-testid={`gallery-item-${item.id}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Badge variant="secondary" className="text-sm font-semibold">
                      Click to learn more
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-1" data-testid={`item-title-${item.id}`}>
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No items found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Detail Modal */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedItem && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold">{selectedItem.title}</DialogTitle>
                <DialogDescription>{selectedItem.description}</DialogDescription>
              </DialogHeader>
              
              <div className="space-y-6">
                {/* Large Image */}
                <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-muted">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Detailed Description */}
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  {selectedItem.detailedDescription.split('\n').map((paragraph: string, index: number) => {
                    if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                      // Bold headers
                      return (
                        <h3 key={index} className="font-bold text-lg mt-4 mb-2 text-foreground">
                          {paragraph.replace(/\*\*/g, '')}
                        </h3>
                      );
                    } else if (paragraph.trim()) {
                      return (
                        <p key={index} className="text-foreground/80 dark:text-foreground/90 mb-3 leading-relaxed">
                          {paragraph}
                        </p>
                      );
                    }
                    return null;
                  })}
                </div>

                <Button 
                  onClick={() => setSelectedItem(null)} 
                  className="w-full"
                  data-testid="button-close-modal"
                >
                  Close
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <PublicFooter />
    </div>
  );
}