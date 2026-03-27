import Exhibitor from "../models/Exhibitor.js";

export const applyForExpo = async (req, res) => {
  try {
    const { companyName, phone, expo } = req.body;

    const email = req.user?.email;
    if(!email) {
      return res.status(401).json({ message: "Unauthorized" })
    }

    if (!companyName || !expo) {
      return res.status(400).json({
        message: "Company name and expo are required",
      });
    }

    const exhibitor = await Exhibitor.create({
      companyName,
      email,
      phone,
      expo,
    });

    res.status(201).json(exhibitor);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to apply for expo" });
  }
};

export const getAllExhibitors = async (req, res) => {
  try {
    const exhibitors = await Exhibitor.find()
      .populate("expo", "title")
      .populate("booth", "boothNumber");

    res.status(200).json(exhibitors);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch exhibitors" });
  }
};

// export const getMyApplications = async (req, res) => {
//   try {
//     const { email } = req.query;

//     if (!email) {
//       return res.status(400).json({ message: "Email is required" });
//     }

//     const exhibitors = await Exhibitor.find({ email })
//       .populate("expo", "title")
//       .populate("booth", "boothNumber");

//     res.status(200).json(exhibitors);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Failed to fetch applications" });
//   }
// };

export const getMyApplications = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const exhibitors = await Exhibitor.find({ email: req.user.email })
      .populate("expo", "title")
      .populate("booth", "boothNumber");

    res.status(200).json(exhibitors);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch applications" });
  }
};

export const updateExhibitorApplication = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, booth } = req.body;

    const exhibitor = await Exhibitor.findById(id);
    if (!exhibitor) return res.status(404).json({ message: "Application not found" });

    if (status) exhibitor.status = status;       // approved / rejected
    if (booth) exhibitor.booth = booth;          // assigned booth ID

    await exhibitor.save();

    const updatedExhibitor = await Exhibitor.findById(id)
      .populate("expo", "title")
      .populate("booth", "boothNumber");

    res.status(200).json(updatedExhibitor);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update application" });
  }
};

export const deleteExhibitor = async (req, res) => {
  try {
    const exhibitor = await Exhibitor.findByIdAndDelete(req.params.id);

    if (!exhibitor) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.status(200).json({ message: "Application deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete application" });
  }
};