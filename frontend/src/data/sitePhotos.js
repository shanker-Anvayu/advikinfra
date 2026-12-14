// Real Adhvik Infra site photography (NTPC TTPS, Talcher), compressed to WebP in /public/site-photos.
// Presentation-only: project records in siteContent.js are untouched. Photos are only mapped onto
// projects that were actually executed at the TTPS site; every other project keeps its own image.

const photo = (file, alt) => ({ src: `/site-photos/${file}.webp`, alt })

export const sitePhotos = {
  heroArch: photo('ttps-excavator-arch', 'Excavators raised in an arch at the NTPC Talcher site with the plant chimney behind'),
  railYard: photo('ttps-rail-yard-boilers', 'Rail line, pedestals and boiler structures at the NTPC Talcher site'),
  siteTeam: photo('ttps-site-team', 'Adhvik Infra site team lined up in safety gear at the NTPC Talcher site'),
  equipmentFleet: photo('ttps-equipment-fleet', 'Adhvik Infra equipment fleet assembled across the NTPC Talcher site'),
  frameBuildingCrane: photo('ttps-frame-building-crane', 'Reinforced concrete frame building rising beside a tower crane'),
  controlBuilding: photo('ttps-control-building', 'Multi-storey plant building under construction wrapped in scaffolding'),
  buildingScaffold: photo('ttps-building-scaffold', 'Scaffolded industrial building frame at the TTPS site'),
  conveyorTrench: photo('ttps-conveyor-trench-rebar', 'Reinforcement cages for a long conveyor trench'),
  trenchWall: photo('ttps-trench-wall-rebar', 'Tall reinforcement walls lining a deep trench excavation'),
  pedestals: photo('ttps-pedestal-foundations', 'Concrete pedestal foundations on prepared ground'),
  columnFoundations: photo('ttps-column-foundations', 'Column foundations and starter bars in an excavated pit'),
  drainStructures: photo('ttps-drain-structures', 'Finished concrete drain structures with workers on site'),
  transitMixer: photo('fleet-transit-mixer', 'Transit mixer truck flanked by excavators'),
  boomPump: photo('fleet-concrete-boom-pump', 'Truck-mounted concrete boom pump between two excavators'),
  trailer: photo('fleet-trailer', 'Heavy trailer with excavators on site'),
  dumperLoader: photo('fleet-dumper-loader', 'Dumper truck, loader and transit mixer working the site'),
}

const projectPhotoById = {
  'coal-handling-plant': sitePhotos.conveyorTrench,
  'ash-handling-plant': sitePhotos.trenchWall,
  'bhel-ntpc-ttps-stage-iii-2x660-a': sitePhotos.trenchWall,
  'bhel-ntpc-ttps-stage-iii-2x660-b': sitePhotos.conveyorTrench,
  'ntpc-bop-1-package': sitePhotos.frameBuildingCrane,
  'dewatering-pumps-ntpc': sitePhotos.columnFoundations,
}

/** Image for a project card: real TTPS photography where it applies, otherwise the project's own image. */
export function projectPhoto(project, fallback) {
  const override = projectPhotoById[project?.id]
  if (override) return override
  return { src: project?.image_url || project?.image || fallback, alt: project?.project_name || project?.title || 'Project site' }
}

export const galleryPhotos = [
  sitePhotos.railYard,
  sitePhotos.frameBuildingCrane,
  sitePhotos.conveyorTrench,
  sitePhotos.pedestals,
  sitePhotos.controlBuilding,
  sitePhotos.drainStructures,
]

export const fleetPhotos = [sitePhotos.boomPump, sitePhotos.transitMixer, sitePhotos.trailer, sitePhotos.dumperLoader]
