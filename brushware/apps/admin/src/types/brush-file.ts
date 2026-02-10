export interface IBrushFile {
    key: string // file name
    group: string;  // multiple files may have the same group, 
                  // this is the case when multiple files are required to render a 3D model
    url: string;
    mimetype: string;
    size: number; // size in bytes
    brush: string;
    main: boolean
    createdAt: Date;
    updatedAt: Date;
  }
  