import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App.jsx';
import DEFAULT_UPDATE_DATA from './data/defaultUpdateData.js';

export function render(url = '/') {
  return renderToString(
    <StaticRouter location={url}>
      <AppShell updateData={DEFAULT_UPDATE_DATA} />
    </StaticRouter>
  );
}
