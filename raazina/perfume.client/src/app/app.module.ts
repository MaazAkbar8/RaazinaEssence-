import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { HeroComponent } from './hero/hero.component';
import { AboutComponent } from './about/about.component';
import { ProductsComponent } from './products/products.component';
import { ContactComponent } from './contact/contact.component';
import { FooterComponent } from './footer/footer.component';
import { MainLayoutComponent } from './main-layout/main-layout.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TeamComponent } from './team/team.component';
import { RegistrationComponent } from './registration/registration.component';
import { ProductDetailedComponent } from './product-detailed/product-detailed.component';
import { TeamDetailComponent } from './team/team-detail/team-detail.component';
import { ReviewComponent } from './review/review.component';
import { ResetPasswordComponent } from './resit-pass/resit-pass.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HeroComponent,
    AboutComponent,
    ProductsComponent,
    ContactComponent,
    FooterComponent,
    MainLayoutComponent,
    TeamComponent,
    RegistrationComponent,
    ProductDetailedComponent,
    TeamDetailComponent,
    ReviewComponent,
    ResetPasswordComponent,
  ],
  imports: [
    BrowserModule, HttpClientModule,
    AppRoutingModule, FormsModule, ReactiveFormsModule  
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
