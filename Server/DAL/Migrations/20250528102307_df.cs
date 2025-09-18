using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace DAL.Migrations
{
    public partial class df : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Realizations_Packages_PackageId",
                table: "Realizations");

            migrationBuilder.RenameColumn(
                name: "PackageId",
                table: "Realizations",
                newName: "PurchaseId");

            migrationBuilder.RenameIndex(
                name: "IX_Realizations_PackageId",
                table: "Realizations",
                newName: "IX_Realizations_PurchaseId");

            migrationBuilder.AlterColumn<string>(
                name: "Img",
                table: "Products",
                type: "nvarchar(max)",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            migrationBuilder.AddForeignKey(
                name: "FK_Realizations_Purchases_PurchaseId",
                table: "Realizations",
                column: "PurchaseId",
                principalTable: "Purchases",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Realizations_Purchases_PurchaseId",
                table: "Realizations");

            migrationBuilder.RenameColumn(
                name: "PurchaseId",
                table: "Realizations",
                newName: "PackageId");

            migrationBuilder.RenameIndex(
                name: "IX_Realizations_PurchaseId",
                table: "Realizations",
                newName: "IX_Realizations_PackageId");

            migrationBuilder.AlterColumn<string>(
                name: "Img",
                table: "Products",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "",
                oldClrType: typeof(string),
                oldType: "nvarchar(max)",
                oldNullable: true);

            migrationBuilder.AddForeignKey(
                name: "FK_Realizations_Packages_PackageId",
                table: "Realizations",
                column: "PackageId",
                principalTable: "Packages",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
