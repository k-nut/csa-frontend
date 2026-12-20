export function filterNameAndStation(searchText) {
  return share => {
    if (!searchText) {
      return true;
    }
    const term = searchText.toLowerCase();
    const nameMatches = share.name && share.name.toLowerCase().includes(term);
    const stationMatches =
      share.station_name &&
      share.station_name.toLowerCase().includes(term);
    return nameMatches || stationMatches;
  };
}
