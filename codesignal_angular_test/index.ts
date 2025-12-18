const {Component} = ng.core;

@Component({
  selector: '#app',
  template: `
    <main>
      <div class="libs-container">
        <div class="libs-container__libs-list libs-container__left">
          <div class="libs-container__libs-list-header">Available libraries</div>
          <div 
            class="libs-container__item"
            *ngFor="let lib of availableLibraries"
            (click)="setSelectedLibrary($event)"
          >{{lib.name}}</div>
        </div>
      
        <div class="libs-container__controls"> 
          <button 
            type="button" 
            aria-label="Right arrow" 
            class="libs-container__arrow-right"
           >
            <svg viewBox="0 0 24 24">
              <path d="M9.5 17l5-5-5-5v10z" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Left arrow"
            class="libs-container__arrow-left"
          > 
            <svg viewBox="0 0 24 24">
              <path d="M9.5 17l5-5-5-5v10z" />
            </svg>
          </button>
        </div>

        <div class="libs-container__libs-list libs-container__right">
          <div class="libs-container__libs-list-header">Selected for installation</div>
          <div 
            class="{{lib.selected ? "libs-container__item libs-container__item--selected" :"libs-container__item"}}"
            *ngFor="let lib of librariesSelectedForInstallation"
            (click)="setSelectedLibrary(lib)"
          >{{lib.name}}</div>
        </div>
      </div>

      <div class="controls-container">
        <button type="button" (click)="installLibs()" class="controls-container__install-btn">Install</button>
      </div>
    </main>
  `
})
class LibrariesInstallerComponent {
  availableLibraries = [
    {selected: false, id: 1, name: 'express'},
    {selected: false, id: 2, name: 'async'},
    {selected: false, id: 3, name: 'request'},
    {selected: false, id: 4, name: 'browserify'},
    {selected: false, id: 5, name: 'grunt'}
  ];

  librariesSelectedForInstallation = [
    {selected: false, id: 6, name: 'socket.io'},
    {selected: false, id: 7, name: 'mocha'}
  ];

  selectedLibrary = null;

  setSelectedLibrary(library) {
    // TODO: Write your code here
    library.selected = !library.selected;
  }

  onMoveLeftClick() {
    // TODO: Write your code here
  }

  onMoveRightClick() {
    // TODO: Write your code here
  }

  installLibs() {
    // TODO: Write your code here
    this.librariesSelectedForInstallation.length = 0;
  }
}


// main.ts
const {BrowserModule} = ng.platformBrowser;
const {NgModule} = ng.core;
const {CommonModule} = ng.common;
const {FormsModule} = ng.forms;

@NgModule({
  imports: [
    BrowserModule,
    CommonModule,
    FormsModule
  ],
  declarations: [LibrariesInstallerComponent],
  bootstrap: [LibrariesInstallerComponent],
  providers: []
})
class LibrariesInstallerModule {
}

const {platformBrowserDynamic} = ng.platformBrowserDynamic;

platformBrowserDynamic()
  .bootstrapModule(LibrariesInstallerModule)
  .catch(err => console.error(err));
