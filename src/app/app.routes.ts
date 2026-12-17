import { type Routes } from '@angular/router';
import { HomePage } from './pages/home-page';
import { DocsLayout } from './pages/docs-layout';
import { GuidePage } from './pages/guide-page';
import { ComponentsIndexPage } from './pages/components-index-page';
import { ComponentDetailPage } from './pages/component-detail-page';
import { ExamplesPage } from './pages/examples-page';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'examples', component: ExamplesPage },
  {
    path: 'docs',
    component: DocsLayout,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'introduction' },
      { path: 'components', component: ComponentsIndexPage },
      { path: 'components/:name', component: ComponentDetailPage },
      { path: ':slug', component: GuidePage },
    ],
  },
  { path: '**', redirectTo: '' },
];
