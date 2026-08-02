import React, { useEffect } from 'react';
import { BusinessDetails, ShopStatus } from '../types';

interface SchemaOrgProps {
  business: BusinessDetails;
  status: ShopStatus;
}

export const SchemaOrg: React.FC<SchemaOrgProps> = ({ business, status }) => {
  useEffect(() => {
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'MeatShop',
      'name': business.name,
      'image': 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?q=80&w=1200&auto=format&fit=crop',
      '@id': 'https://goodluckchickenshop.com',
      'url': 'https://goodluckchickenshop.com',
      'telephone': business.phone,
      'email': business.email,
      'priceRange': '₹₹',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': `${business.address.street}, ${business.address.landmark}`,
        'addressLocality': business.address.area,
        'addressRegion': business.address.state,
        'postalCode': business.address.pincode,
        'addressCountry': 'IN'
      },
      'geo': {
        '@type': 'GeoCoordinates',
        'latitude': 27.2885,
        'longitude': 83.1345
      },
      'openingHoursSpecification': {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday'
        ],
        'opens': '06:00',
        'closes': '22:00'
      },
      'founder': {
        '@type': 'Person',
        'name': business.owner
      },
      'foundingDate': '2015',
      'description': 'Fresh & Hygienic Chicken Shop in Siddharth Nagar. Trusted Since 2015. Daily Fresh Morning Cutting, Home Delivery, Bulk Orders, Restaurant Supply.'
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(jsonLd);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, [business, status]);

  return null;
};
