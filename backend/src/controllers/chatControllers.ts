import type { NextFunction, Response } from "express";
import type { AuthRequest } from "../middleware/auth";
import { Chat } from "../models/Chat.model";
import { Types } from "mongoose";

export async function getChats(
	req: AuthRequest,
	res: Response,
	next: NextFunction,
) {
	try {
		const userId = req.userId;
		if (!userId) {
			return res.status(400).json({ message: "User ID not found" });
		}

		const chat = await Chat.find({ participants: userId })
			.populate("participants", "name email avatar")
			.populate("lastMessage")
			.sort({ lastMessageAt: -1 });

		const formattedChats = chat.map((chat) => {
			const otherParticipant = chat.participants.find(
				(p) => p._id.toString() !== userId,
			);
			if (!otherParticipant) {
				throw new Error(`Chat ${chat._id} has no other participant`);
			}
			return {
				_id: chat._id,
				participant: otherParticipant,
				lastMessage: chat.lastMessage,
				lastMessageAt: chat.lastMessageAt,
				createdAt: chat.createdAt,
				updatedAt: chat.updatedAt,
			};
		});
		res.json(formattedChats);
	} catch (error) {
		res.status(500);
		next(error);
	}
}

export async function getOrCreateChat(
	req: AuthRequest,
	res: Response,
	next: NextFunction,
) {
	try {
		const userId = req.userId;
		const { participantId } = req.params;

		if (!participantId) {
			return res.status(400).json({ message: "Participant ID is required" });
		}

		if (participantId === userId) {
			return res
				.status(400)
				.json({ message: "Cannot create chat with yourself" });
		}

		let chat = await Chat.findOne({
			participants: { $all: [userId, participantId] },
		})
			.populate("participants", "name email avatar")
			.populate("lastMessage");

		if (!chat) {
			const NewChat = new Chat({
				participants: [userId, participantId],
			});
			await NewChat.save();
			chat = await NewChat.populate("participants", "name email avatar");
		}
		const otherParticipant = chat.participants.find(
			(p) => p._id.toString() !== userId,
		);
		if (!otherParticipant) {
			throw new Error(`Chat ${chat._id} has no other participant`);
		}
		res.json({
			_id: chat._id,
			participant: otherParticipant,
			lastMessage: chat.lastMessage,
			lastMessageAt: chat.lastMessageAt,
			createdAt: chat.createdAt,
			updatedAt: chat.updatedAt,
		});
	} catch (error) {
		res.status(500);
		next(error);
	}
}
