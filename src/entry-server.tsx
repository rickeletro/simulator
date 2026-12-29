import { renderToString } from 'react-dom/server';
import { App } from './App';
import { ALL_ROUTES, ROUTE_META, ROUTE_PATHS, type RouteId } from './routes';

export { ALL_ROUTES };

export function renderRoute(route: RouteId) {
  const html = renderToString(<App initialRoute={route} />);
  const meta = ROUTE_META[route];
  return {
    html,
    path: ROUTE_PATHS[route],
    title: meta.title,
    description: meta.description,
    priority: meta.priority,
    changefreq: meta.changefreq,
  };
}
