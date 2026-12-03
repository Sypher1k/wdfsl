'use client';

import { useState } from 'react';
import mapData from '@/data/southernCoverageMap.json';

type Division = (typeof mapData.divisions)[number];

const coveredDivisions: Record<string, Set<string>> = {
  Hambantota: new Set(['Ambalantota', 'Angunakolapelessa', 'Beliatta', 'Hambantota', 'Katuwana', 'Lunugamwehera', 'Okewela', 'Sooriyawewa', 'Tangalle', 'Thissamaharama', 'Walasmulla', 'Weeraketiya']),
  Monaragala: new Set(['Thanamalwila', 'Sevanagala', 'Wellawaya', 'Buttala', 'Katharagama']),
  Ratnapura: new Set(['Embilipitiya']),
};

const coverageDivisions = mapData.divisions.filter((division) => coveredDivisions[division.district]?.has(division.name));

const districtColors: Record<string, string> = {
  Hambantota: '#a46147',
  Monaragala: '#7d8060',
  Ratnapura: '#34483d',
};

export default function SouthernCoverageMap() {
  const [activeDivision, setActiveDivision] = useState<Division | null>(null);

  return (
    <div className="coverage-map">
      <div className="coverage-map-heading">
        <div>
          <div className="section-label">DIVISIONAL COVERAGE</div>
          <p>Hover over a colored division to see its name.</p>
        </div>
        <div className="coverage-map-legend" aria-label="District colors">
          {Object.entries(districtColors).map(([district, color]) => (
            <span key={district}><i style={{ backgroundColor: color }} />{district}</span>
          ))}
        </div>
      </div>
      <div className="coverage-map-canvas">
        <div className={`coverage-map-tooltip${activeDivision ? ' is-visible' : ''}`} aria-live="polite">
          {activeDivision ? <><strong>{activeDivision.name}</strong><span>{activeDivision.district} District</span></> : 'Select a division'}
        </div>
        <svg className="coverage-map-svg" viewBox="140 600 300 200" role="group" aria-label="Map zoomed into southern Sri Lanka, highlighting Divisional Secretariat divisions in Hambantota, Monaragala and Ratnapura districts">
          <g className="coverage-map-country">
            {mapData.districts.map((district) => <path key={district.name} d={district.d} aria-hidden="true" />)}
          </g>
          <g className="coverage-map-divisions">
            {coverageDivisions.map((division) => (
              <path
                key={`${division.district}-${division.name}`}
                d={division.d}
                fill={districtColors[division.district]}
                className={activeDivision?.name === division.name ? 'is-active' : ''}
                aria-label={`${division.name}, ${division.district} District`}
                onPointerEnter={() => setActiveDivision(division)}
                onPointerLeave={() => setActiveDivision(null)}
              >
              </path>
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
