import {apiClient} from './client';

export interface DashboardResponse {
  color?: string;
  [key: string]: any;
}

export interface ParsedDashboard {
  colorHex: string | null;
  raw: DashboardResponse;
}

export async function fetchDashboard(
  token: string,
): Promise<ParsedDashboard> {
  const response = await apiClient.post(
    '/dashboard.php',
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  const data = response.data as DashboardResponse;

  let colorHex: string | null = null;

  if (typeof data === 'string') {
    colorHex = data;
  } else {
    const rootColor =
      (data as any)?.color ??
      (data as any)?.dashboardColor ??
      (data as any)?.theme_color ??
      (data as any)?.dynamicColor;

    const nestedColor =
      (data as any)?.dashboard?.color?.dynamic_color ??
      (data as any)?.dashboard?.color ??
      (data as any)?.dashboard?.dynamic_color;

    colorHex = (rootColor ?? nestedColor) ?? null;
  }

  return {
    colorHex: colorHex ? String(colorHex) : null,
    raw: data,
  };
}

