using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace DAL.Migrations
{
    public partial class ghjk : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ProductRealization");

            migrationBuilder.AddColumn<int>(
                name: "ProductId",
                table: "Realizations",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.CreateIndex(
                name: "IX_Realizations_ProductId",
                table: "Realizations",
                column: "ProductId");

            migrationBuilder.AddForeignKey(
                name: "FK_Realizations_Products_ProductId",
                table: "Realizations",
                column: "ProductId",
                principalTable: "Products",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Realizations_Products_ProductId",
                table: "Realizations");

            migrationBuilder.DropIndex(
                name: "IX_Realizations_ProductId",
                table: "Realizations");

            migrationBuilder.DropColumn(
                name: "ProductId",
                table: "Realizations");

            migrationBuilder.CreateTable(
                name: "ProductRealization",
                columns: table => new
                {
                    ProductsId = table.Column<int>(type: "int", nullable: false),
                    RealizationsId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ProductRealization", x => new { x.ProductsId, x.RealizationsId });
                    table.ForeignKey(
                        name: "FK_ProductRealization_Products_ProductsId",
                        column: x => x.ProductsId,
                        principalTable: "Products",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_ProductRealization_Realizations_RealizationsId",
                        column: x => x.RealizationsId,
                        principalTable: "Realizations",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_ProductRealization_RealizationsId",
                table: "ProductRealization",
                column: "RealizationsId");
        }
    }
}
