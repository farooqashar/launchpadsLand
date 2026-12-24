const launchpadsUrl = 'https://api.spacexdata.com/v4/launchpads';

export async function fetchLaunchpads(id) {
  const url = id === undefined ? launchpadsUrl : `${launchpadsUrl}/${encodeURIComponent(id)}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`SpaceX API request failed (${response.status}): ${url}`);
  }

  return response.json();
}
