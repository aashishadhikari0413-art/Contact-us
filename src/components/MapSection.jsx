export default function MapSection() {
  return (
    <div className="bg-gray-200 rounded-xl overflow-hidden shadow-card h-[700px]">
      <iframe
        title="map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3565.473566423967!2d87.2698637762216!3d26.665332770676397!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ef6d4294d31e31%3A0x9a275720ede1169a!2striangle%20trust%20educational%20consultancy%20(p.)%20Ltd.!5e0!3m2!1sen!2snp!4v1770787948476!5m2!1sen!2snp"
        className="w-4xl h-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}