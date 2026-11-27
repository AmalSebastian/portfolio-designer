import { Routes } from '@angular/router';
import {LandingPage,DashboardPage,TemplatesPage} from './app';
import {EditorPage,HelpPage} from './editor';
import {PreviewPage,SettingsPage} from './support';

export const routes: Routes = [
 {path:'',component:LandingPage,title:'PortfoliAI — Design. Create. Download. Own.'},
 {path:'dashboard',component:DashboardPage,title:'Your dashboard · PortfoliAI'},
 {path:'templates',component:TemplatesPage,title:'Templates · PortfoliAI'},
 {path:'editor/:id',component:EditorPage,title:'Website editor · PortfoliAI'},
 {path:'preview/:id',component:PreviewPage,title:'Website preview · PortfoliAI'},
 {path:'settings/ai',component:SettingsPage,title:'AI settings · PortfoliAI'},
 {path:'help',component:HelpPage,title:'Help · PortfoliAI'},
 {path:'**',redirectTo:''}
];
