
package model;

public class DanhMuc {
    private int danhMucID;
    private String tenDanhMuc;
    private String moTa;
    private boolean trangThai;

    public DanhMuc(int danhMucID, String tenDanhMuc,
                   String moTa, boolean trangThai) {
        this.danhMucID = danhMucID;
        this.tenDanhMuc = tenDanhMuc;
        this.moTa = moTa;
        this.trangThai = trangThai;
    }

    public int getDanhMucID() {
        return danhMucID;
    }

    public String getTenDanhMuc() {
        return tenDanhMuc;
    }

    public String getMoTa() {
        return moTa;
    }

    public boolean isTrangThai() {
        return trangThai;
    }
}
