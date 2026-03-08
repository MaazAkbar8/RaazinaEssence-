import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
 
import { ProductsComponent } from './products/products.component';
import { AboutComponent } from './about/about.component';
import { MainLayoutComponent } from './main-layout/main-layout.component';
import { RegistrationComponent } from './registration/registration.component';
import { ProductDetailedComponent } from './product-detailed/product-detailed.component';
import { TeamDetailComponent } from './team/team-detail/team-detail.component';
import { ReviewComponent } from './review/review.component';
import { ResetPasswordComponent } from './resit-pass/resit-pass.component';
 
 

const routes: Routes = [
  { path: '', component: MainLayoutComponent }, // default main site at /
   
  { path: 'register', component: RegistrationComponent },
  { path: 'about/:type', component: AboutComponent },
  { path: 'review /:type', component: ReviewComponent },
  
  { path: 'product-detail/:id', component: ProductDetailedComponent },
  { path: 'reset-password', component:ResetPasswordComponent },
  { path: 'team/:id', component: TeamDetailComponent },
  {
    path: 'admin',
    loadChildren: () =>
      import('./admin/admin.module').then(m => m.AdminModule) // lazy-load admin
  },
  { path: '**', redirectTo: '' } // fallback to main site
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled', onSameUrlNavigation: 'reload' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
