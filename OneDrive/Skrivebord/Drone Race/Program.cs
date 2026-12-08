using DroneRace.Models;
using DroneRace.Service;



DroneSimulator simulator = new DroneSimulator(); // Create an instance of the DroneSimulator class


//opprete to droner
DroneModel drone1 = new DroneModel("Drone 1", 100, 5);
DroneModel drone2 = new DroneModel("Drone 2", 150, 3);

//opprete thread

Thread thread1 = new Thread(() => simulator.DroneFly(drone1));

Thread thread2 = new Thread(() => simulator.DroneFly(drone2));

Console.WriteLine("Starting av kontrolltårn og droner fly...");

thread1.Start();
thread2.Start();

// Wait for both threads to complete
thread1.Join();
thread2.Join();

// Display a message indicating that both drone flights have completed

Console.WriteLine("Alle droner har fullført flyvningen gjennom sjekkpunktene.");

Console.WriteLine("Starting av kontrolltårn og droner fly...");


DroneModel drone3 = new DroneModel("Drone 3", 200, 2);
DroneModel drone4 = new DroneModel("Drone 4", 250, 1);

try
{
    Console.WriteLine("scenarioet med async/await...");

    Task task1 = simulator.DroneFlySimulationAsync(drone3);
    Task task2 = simulator.DroneFlySimulationAsync(drone4);

    await Task.WhenAll(task1, task2);// Wait for both tasks to complete
}
catch (Exception ex)
{
    Console.WriteLine($"Feil oppstod under droneflyvningen: {ex.Message}");
}
