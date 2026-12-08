using DroneRace.Models;

namespace DroneRace.Service
{
    public class DroneSimulator //metode to simulate the drone flying through checkpoints
    {
        private readonly List<DroneModel> _drones;

        public DroneSimulator()
        {
            _drones = new List<DroneModel>();
        }

        public void AddDrone(DroneModel drone)
        {
            _drones.Add(drone);
        }

        public void DeleteDrone(DroneModel drone)
        {
            _drones.Remove(drone);
        }


        public void DroneFly(DroneModel drone)//metode to simulate the drone flying through checkpoints

        {
            Console.WriteLine($"Drone {drone.Name} is flying with a delay of {drone.DelayMs} ms and can pass through a maximum of {drone.MaxCheckpoints} checkpoints.");

            for (int i = 0; i <= drone.MaxCheckpoints; i++)
            {
                Console.WriteLine($"Drone {drone.Name} is passing through checkpoint {i}.");

                Thread.Sleep(drone.DelayMs);//simulate the delay for the drone to pass through the checkpoint
            }

            Console.WriteLine($"Drone : {drone.Name} er ferdig med å fly gjennom alle {drone.MaxCheckpoints} sjekkpunktene.");
            Console.WriteLine();



        }

        public async Task DroneFlySimulationAsync(DroneModel drone)//metode to simulate the drone flying through checkpoints

        {

            // Simuler minst ett feilscenario

            if (drone.DelayMs < 0)
            {

                throw new ArgumentException($"{drone.Name}'s delay cannot be negative(Ugyldig).");
            }

            Console.WriteLine($"Drone {drone.Name} is flying nå.");

            for (int i = 0; i <= drone.MaxCheckpoints; i++)
            {
                if (drone.Name == "Drone 3" && i == 50)
                {
                    throw new Exception($"Drone {drone.Name} får motorfei på checkpoint {i}.");
                }

                Console.WriteLine($"Drone {drone.Name} is passing through checkpoint {i}.");

                await Task.Delay(drone.DelayMs);//simulate the delay for the drone to pass through the checkpoint

            }//end of for loop

            Console.WriteLine($"Drone : {drone.Name} er ferdig med å fly gjennom alle {drone.MaxCheckpoints} sjekkpunktene.");

        }
    }
}