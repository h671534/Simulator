using System.ComponentModel;
using System.Reflection.Metadata;

Console.WriteLine("skrive en produkt ID");

int id = int.Parse(Console.ReadLine() ?? "0");

string produktn = "pc";
decimal produktprice = 24343;




Produkt p = new Produkt();




if (produktprice < 0)
{

    Console.WriteLine("Produkt har ugyldig price");

}
else
{

    Console.WriteLine("Produkt Navn :" + produktn + " " + "som koster " + produktprice);
}