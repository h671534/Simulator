namespace DroneRace.Models
{
    public class DroneModel
    {
        public string Name { get; set; }

        public int MaxCheckpoints { get; set; }
        public int DelayMs { get; set; } //for å simulere forsinkelsen for dronen til å passere gjennom sjekkpunktet



        public DroneModel(string name, int maxCheckpoints, int delayMs)
        {
            Name = name;
            MaxCheckpoints = maxCheckpoints;
            DelayMs = delayMs;

        }






    }
}